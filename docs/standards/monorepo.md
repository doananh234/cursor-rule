# Monorepo/Multi-Repo with Private NPM Packages

## Table of content

* * *

## 1\. Monorepo Structure
  

The key to managing separate vendor modules and shared references while maintaining privacy is a well-defined directory structure and potentially leveraging build tools that understand monorepos

  

```plain
/
├── .github/          # CI/CD workflows (shared for all vendors, but potentially with conditional logic)
├── packages/
│   ├── shared-libs/  # Common libraries, interfaces, utility functions (viewable by all vendors)
│   │   ├── module-A/
│   │   ├── module-B/
│   │   └── ...
│   ├── vendor-1-modules/
│   │   ├── module-X/ # Vendor 1's private module
│   │   ├── module-Y/ # Vendor 1's private module
│   │   └── ...
│   ├── vendor-2-modules/
│   │   ├── module-P/ # Vendor 2's private module
│   │   ├── module-Q/ # Vendor 2's private module
│   │   └── ...
│   └── ...
├── apps/             # If you have integrated applications that consume these modules
│   ├── main-app/
│   ├── admin-panel/
│   └── ...
├── docs/             # Shared documentation
├── scripts/          # Shared build/deployment scripts (potentially with logic to hide vendor-specific details)
├── package.json      # Monorepo-level dependencies (e.g., build tools)
├── lerna.json        # Or nx.json, turborepo.json if using those tools
└── ...
```

  
## Multi-Repo with Private NPM Packages
  

1. **Core/Shared Libraries Repository (Your Team's Repo):**
    *   This is where your `shared-libs` modules will live.
    *   This repository is controlled solely by your internal team.
    *   These modules will be published as **private NPM packages** to a private package registry (GitLab Package Registry).
2. **Vendor-Specific Repositories (One per Vendor):**
    *   Each vendor gets their _own, private Git repository_.
    *   This repository will only contain the code for their specific module(s).
    *   Vendors will **not** have access to any other vendor's repository or your core/shared libraries repository directly.
3. **Main Application Repository (Your Team's Repo):**
    *   This is where your main application(s) reside.
    *   This application will consume all the vendor modules (as private NPM packages) and your shared libraries (also as private NPM packages).
    *   This repository is also controlled solely by your internal team.

  

**Key Considerations for Structure (setup multi repo with monorepo):**

  

*   **`shared-libs/`****\*\*\*\*:** This directory is crucial. It contains code that all vendors need to access, such as data models, API interfaces, utility functions, or common components. This code should be developed and maintained by your core team or a designated vendor with appropriate visibility.
*   **`vendor-X-modules/`****\*\*\*\*:** Each vendor gets their own dedicated directory(~ gitlab repo). This is where their private modules reside.
*   **References:** Vendors can reference modules within `shared-libs/` using linking package registry or by setting up package manager workspaces (e.g., Yarn Workspaces, pnpm workspaces) or build system configurations (e.g., TypeScript path aliases, Webpack aliases) that allow for internal package referencing.
*   **Build System:** A monorepo-aware build tool (like Nx or Lerna, pnpm) is highly recommended. These tools can:
    *   Detect dependencies between modules (e.g., `vendor-1-modules/module-X` depends on `shared-libs/module-A`).
    *   Run builds, tests, and linters only on affected projects.
    *   Manage versioning and publishing of individual packages within the monorepo.

  
## 2\. Git Workflow (Adapted Gitflow)
  
### Core Branches:
  

*   **`main`****\*\*\*\*:** Represents the latest stable, production-ready code for the _entire_ monorepo. Only releases or hotfixes are merged directly here.
*   **`develop`****\*\*\*\*:** Integration branch for all ongoing development. All vendor feature branches are merged here.
*   `prod` : The `prod` branch is the **most critical branch** in your Git repository. It represents the codebase that is currently deployed and running in your **production environment**.
*   `uat`: The `uat` branch is a **staging or pre-production branch** used for final verification by business users and stakeholders.

  
### Vendor-Specific Branches & Permissions:
  

1. **Vendor Development Branches for apps (website, main server,...)**
    *   Each vendor will work on feature branches (e.g., `feature/vendor1/new-dashboard-widget`, `feature/vendor2/api-enhancement`) and **`vendor-X-modules`** repo.
    *   feature branches alway create from `prod` branch.
    *   **Crucially, vendors should** **_only_** **have write/push access to their own** **`vendor-X-modules`** **repo and feature branches.**
    *   Your internal team or a designated "integration" role will have broader write access.
2. **Pull Request (PR) Workflow for Vendors:**
    *   When a vendor completes a feature, they create a Pull Request from their feature branch **into the** **`develop`** **branch.**
        *   **PR Review:Your Internal Team:** Must review all PRs, especially for changes in `shared-libs/` or any potential cross-vendor impacts.
        *   **Vendor's Own Reviewers:** The vendor's team should perform their own internal code review before submitting the PR.
        *   **Automated Checks:** Implement extensive CI/CD checks for:
            *   Linting and formatting.
            *   Unit tests for the changed module.
            *   Integration tests (if applicable).
            *   **Crucially: Static analysis to ensure vendors are not accessing unauthorized paths (e.g., trying to** **`import`** **from another vendor's module directly). This might require custom tooling or a robust module boundary enforcement strategy with tools like Nx.**
3. **Shared Module Updates:**
    *   If a vendor identifies a need for a change in a `shared-libs/` module, they should **not** directly modify it. Instead, they should:
        *   Open an issue or request to your core team.
        *   Your core team (or a designated internal developer) will make the change in `shared-libs/`.
        *   This change will then be merged into `develop` and communicated to all relevant vendors so they can pull the updated `develop` branch and adapt their code.

  
### Release Workflow (Adapted from Gitflow):
  

1. **`develop`** **to** **`prod`** **Branch:**
    *   When enough features are complete for a release (typically at the end of a sprint), a `release/vX.Y.Z` branch is created from `prod`. Then create PR of feature branch into `release/vX.Y.Z`
    *   **Permissions:** Only your core team should have write access to `release` branches. Vendors get read-only access for testing.
    *   **Testing:** Thorough testing (QA, UAT) occurs on this `release` branch. Vendors can test their modules in the integrated release candidate environment.
    *   **Bug Fixes:** Any bug fixes identified during the release testing phase are committed directly to the `release` branch. These bug fixes should then be **cherry-picked back** to `develop` to ensure they are included in future development.
2. **`release`** **to** **`prod`** **and** **`develop`****\*\*\*\*:**
    *   Once the `release` branch is stable and fully tested, it's merged into `main`. This is your production version.
    *   The `release` branch is also merged back into `develop` to ensure `develop` always contains all the changes that went into the release.
    *   A tag (`vX.Y.Z`) is created on `prod` for the release version.

  
### Hotfix Workflow:
  

1. **`hotfix`** **Branch:**
    *   If a critical bug is found in production (`prod`), a `hotfix/vX.Y.Z` branch is created directly from `prod`.
    *   **Permissions:** Only your core team or a highly trusted individual should have write access to hotfix branches.
    *   **Fix:** The bug is fixed directly on this `hotfix` branch.
    *   **Testing:** Quick verification tests.
2. **`hotfix`** **to** `prod` **and** **`develop`****\*\*\*\*:**
    *   Once fixed and verified, the `hotfix` branch is merged into `prod`.
    *   The `hotfix` branch is also merged back into `develop` to ensure the fix is incorporated into ongoing development.
    *   A tag (`vX.Y.Z`) is created on `prod`.

* * *

  
## 3\. Enforcing Code Isolation
  

*   **Git Permissions:** The first line of defense. Restrict push access for vendors to only their designated `vendor-X-modules/` folders. This is typically done using path-based access controls offered by your Git hosting provider (e.g., GitLab Protected Paths, GitHub Branch Protection Rules with path restrictions). However, **this doesn't prevent them from cloning the whole repo and** **_seeing_** **the code locally.**
*   **Monorepo Tooling for Module Boundaries:**
    *   **Custom Linting/Pre-commit Hooks:** You can write custom scripts that run before commits or during CI to check import statements and prevent unauthorized cross-vendor imports.
    *   **Separate Repositories (Alternative/Hybrid):** If the privacy requirement is absolutely strict and vendors cannot even _clone_ other vendors' code, a pure monorepo might not be feasible. In this case, you might consider a hybrid approach:
        *   **Core / Shared Libraries:** One central monorepo managed by your team.
        *   **Vendor Modules:** Each vendor has their _own private repository_ for their modules.
        *   **Dependency Management:** Vendors would consume shared libraries from your central repo as published packages (e.g., npm packages, NuGet packages, Maven artifacts). When they need to reference another vendor's _interface_ or _contract_ (not implementation), you would need to define those contracts within your `shared-libs` module.
        *   **Integration:** You'd have an "integration" or "orchestration" repository/project that pulls in all vendor modules (as submodules or published packages) to build the final application. This adds complexity to dependency management and continuous integration/deployment.
*   **Clear Contracts for Shared Modules:** Ensure that `shared-libs` modules only expose necessary interfaces and data structures, and not internal implementation details that might inadvertently reveal other vendor's logic.
*   **Legal Agreements:** Beyond technical measures, have robust legal agreements with your vendors regarding intellectual property and confidentiality to back up your technical controls.

  
## `.npmrc` Injects Packages for Vendors
  

Here's the workflow for how vendors interact with your shared components:

  

1. **Your Team Publishes Shared Libraries:**
    *   Your internal team develops and maintains the `shared-libs` modules (e.g., `@your-org/shared-utils`, `@your-org/api-types`).
    *   When these modules are ready, your team **publishes** them to your chosen private NPM registry. This makes them available as installable packages, just like public NPM packages, but only to those with authentication.
2. **Vendors Configure** **`.npmrc`** **for Access:**
    *   For a vendor to install and use your shared packages, they need to tell `npm` (or `yarn`, `pnpm`) where to find them and how to authenticate.
    *   You will provide each vendor with a `.npmrc` file snippet (or instructions on how to create it) that points to your private registry and includes an authentication token.
    *   **Example** **`.npmrc`** **for a Vendor:**
    *   Ini, TOML

  

```plain
  # points to your private registry for packages scoped with @your-org
  @your-org:registry=https://your-private-registry.com/npm/
  
  # Authentication token for the private registry//your-private-registry.com/npm/:_authToken=${NPM_AUTH_TOKEN_FOR_VENDOR_X}always-auth=true
```

  

```plain
  *       *   `@your-org:registry`: This line maps a specific NPM scope (e.g., `@your-org`) to your private registry URL. This means any package starting with `@your-org/` will be looked for at this private registry.
  *   [`//your-private-registry.com/npm/:_authToken`](about:blank): This is where the authentication token (usually a Personal Access Token or a machine token) for accessing your private registry goes.
  *   `always-auth=true`: Ensures that authentication is always attempted for this registry.
  *   **Important:** The `${NPM_AUTH_TOKEN_FOR_VENDOR_X}` should be an _environment variable_ or provided to the vendor securely (e.g., via a secrets manager, not hardcoded into the `.npmrc` file that gets committed). You'll generate a unique, read-only token for each vendor with access only to the necessary shared packages.
```

  

1. **Vendors Install Shared Packages:**
    *   In their private repository, a vendor's `package.json` file will list the shared packages as dependencies: JSON

  

```perl
  {
    "name": "vendor-x-module-y",
    "version": "1.0.0",
    "dependencies": {
      "@your-org/shared-utils": "^1.0.0",
      "@your-org/api-types": "^2.1.0"
    }
  }
```

  

```plain
  *   When the vendor runs `npm install` (or `yarn install`, `pnpm install`) in their repository, `npm` will:
  1. Read their `.npmrc` file.
  2. See that `@your-org` scoped packages should come from
```

  

\[

  

[your-private-registry.com](http://your-private-registry.com)

  

[https://your-private-registry.com/npm/](https://your-private-registry.com/npm/)

  

\]([https://your-private-registry.com/npm/](https://your-private-registry.com/npm/))

  

```plain
1.     1. .
 2. Use the provided authentication token to download the specific versions of `@your-org/shared-utils` and `@your-org/api-types`.
 *   **Crucially, the vendor only downloads the** **_compiled_** **or** **_packaged_** **version of your shared libraries. They do not get the source code for them, nor do they get access to any other vendor's code.**
```

  
## Benefits of this Approach:
  

*   **Absolute Code Isolation:** Vendors literally cannot clone or view other vendors' source code or your core library source code. They only interact with published packages.
*   **Clear Contracts:** This forces you to define very clear and stable APIs/interfaces for your shared libraries, as they become external dependencies for vendors.
*   **Independent Development Cycles:** Vendors can develop and release their modules at their own pace without needing to be in the same Git repository as others.
*   **Scalability:** Easier to add or remove vendors and manage their code independently.

  
## Challenges to Consider:
  

*   **Increased Overhead for Shared Library Updates:** Every change to a shared library requires publishing a new version to the private registry, and vendors then need to update their `package.json` and `npm install` to get the latest.
*   **Version Management:** You'll need a strategy for versioning your shared libraries (e.g., semantic versioning). Breaking changes require careful coordination with all consuming vendors.
*   **Private Registry Management:** You need to set up and maintain a private NPM registry, and manage user/token access.
*   **Debugging Across Boundaries:** Debugging issues that involve interactions between a vendor's module and a shared library can be slightly more complex, as you're dealing with published artifacts.
*   **Initial Setup Complexity:** Setting up the private registry and initial `.npmrc` configurations for each vendor will require some effort.
*   **CI/CD Complexity:** Your main application's CI/CD will need to pull from multiple sources (your main app repo, and then fetch vendor packages from the private registry).

  
## Tools for Private NPM Registries:
  

**GitLab Package Registry:** Similar integration for GitLab users.

  
## Summary of the Approach:
  

1. **Monorepo with Logical Separation:** Use `packages/shared-libs/` for public, shared code and `packages/vendor-X-modules/` for private vendor code.
2. **Adapted Gitflow:** `main` (production), `develop` (integration), `release/*` (release candidates), `hotfix/*` (urgent fixes).
3. **Strict Git Permissions:** Leverage your Git hosting platform to restrict vendors' write access to only their designated folders. Acknowledge this doesn't prevent cloning and viewing.
4. **Automated Module Boundary Enforcement:** Use tools like Nx's `enforce-module-boundaries` or custom linters in CI/CD to prevent unauthorized imports between vendor modules. This is your primary technical control for privacy at the code level.
5. **Clear Communication:** Maintain excellent communication with vendors about shared library updates and integration processes.
6. **Centralized Integration Team:** Your internal team plays a crucial role in merging vendor changes, managing shared libraries, and overseeing releases.