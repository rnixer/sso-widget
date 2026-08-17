// class SSOLogin extends HTMLElement {
//   connected = false;

//   connectedCallback() {
//     if (this.connected) return;
//     this.connected = true;

//     this.authBaseUrl = this.getAttribute("auth-base-url") || "";
//     this.appKey = this.getAttribute("app-key") || "";
//     this.returnTo = this.getAttribute("return-to") || "/";
//     this.providersAttr =
//       this.getAttribute("providers") || "google,facebook,line";
//     this.mode = this.getAttribute("mode") || "modal";
//     this.title = this.getAttribute("title") || "Sign in";
//     this.subtitle =
//       this.getAttribute("subtitle") || "Choose how you want to continue";
//     this.buttonText = this.getAttribute("button-text") || this.title;

//     this.providers = this.providersAttr
//       .split(",")
//       .map((item) => item.trim().toLowerCase())
//       .filter(Boolean);

//     if (!this.authBaseUrl || !this.appKey) {
//       this.renderError("sso-login: missing auth-base-url or app-key");
//       return;
//     }

//     this.attachShadow({ mode: "open" });
//     this.render();
//     this.bindEvents();
//   }

//   renderError(message) {
//     this.innerHTML = `<div style="color:red;font-family:Arial,sans-serif;">${message}</div>`;
//   }

//   getProviderLabel(provider) {
//     const labels = {
//       google: "Google",
//       facebook: "Facebook",
//       line: "LINE",
//     };
//     return labels[provider] || provider;
//   }

//   getProviderIcon(provider) {
//     const icons = {
//       google: "G",
//       facebook: "f",
//       line: "L",
//     };
//     return icons[provider] || "?";
//   }

//   buildLoginUrl(provider) {
//     const url = new URL(
//       `${this.authBaseUrl.replace(/\/$/, "")}/auth/login/${provider}`,
//     );
//     url.searchParams.set("app_key", this.appKey);
//     url.searchParams.set("return_to", this.returnTo);
//     return url.toString();
//   }

//   goLogin(provider) {
//     window.location.href = this.buildLoginUrl(provider);
//   }

//   renderProviderButtons() {
//     return this.providers
//       .map((provider) => {
//         const label = this.getProviderLabel(provider);
//         const icon = this.getProviderIcon(provider);

//         return `
//           <button class="provider-btn" data-provider="${provider}" type="button">
//             <span class="provider-icon">${icon}</span>
//             <span class="provider-label">Continue with ${label}</span>
//           </button>
//         `;
//       })
//       .join("");
//   }

//   render() {
//     const isModal = this.mode === "modal";

//     this.shadowRoot.innerHTML = `
//       <style>
//         :host {
//           display: inline-block;
//           font-family: Inter, Arial, sans-serif;
//           color: #111827;
//         }

//         .primary-btn {
//           appearance: none;
//           border: none;
//           border-radius: 999px;
//           padding: 12px 20px;
//           font-size: 14px;
//           font-weight: 600;
//           cursor: pointer;
//           background: #111827;
//           color: white;
//           transition: opacity 0.2s ease, transform 0.2s ease;
//         }

//         .primary-btn:hover {
//           opacity: 0.92;
//         }

//         .primary-btn:active {
//           transform: translateY(1px);
//         }

//         .buttons-wrap {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//           width: min(100%, 360px);
//         }

//         .modal-overlay {
//           position: fixed;
//           inset: 0;
//           background: rgba(17, 24, 39, 0.55);
//           display: none;
//           align-items: center;
//           justify-content: center;
//           z-index: 999999;
//           padding: 20px;
//         }

//         .modal-overlay.open {
//           display: flex;
//         }

//         .modal {
//           width: 100%;
//           max-width: 420px;
//           background: white;
//           border-radius: 20px;
//           box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
//           padding: 22px;
//           position: relative;
//           box-sizing: border-box;
//         }

//         .close-btn {
//           position: absolute;
//           top: 14px;
//           right: 14px;
//           border: none;
//           background: #f3f4f6;
//           width: 34px;
//           height: 34px;
//           border-radius: 999px;
//           cursor: pointer;
//           font-size: 18px;
//           line-height: 1;
//         }

//         .close-btn:hover {
//           background: #e5e7eb;
//         }

//         .modal-title {
//           margin: 0 36px 8px 0;
//           font-size: 22px;
//           font-weight: 700;
//           color: #111827;
//         }

//         .modal-subtitle {
//           margin: 0 0 18px 0;
//           font-size: 14px;
//           line-height: 1.6;
//           color: #6b7280;
//         }

//         .provider-list {
//           display: flex;
//           flex-direction: column;
//           gap: 12px;
//         }

//         .provider-btn {
//           width: 100%;
//           appearance: none;
//           border: 1px solid #e5e7eb;
//           background: white;
//           border-radius: 14px;
//           padding: 14px 16px;
//           display: flex;
//           align-items: center;
//           gap: 12px;
//           cursor: pointer;
//           transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
//           text-align: left;
//         }

//         .provider-btn:hover {
//           background: #f9fafb;
//           border-color: #d1d5db;
//         }

//         .provider-btn:active {
//           transform: translateY(1px);
//         }

//         .provider-icon {
//           width: 30px;
//           height: 30px;
//           border-radius: 999px;
//           background: #111827;
//           color: white;
//           display: inline-flex;
//           align-items: center;
//           justify-content: center;
//           font-weight: 700;
//           font-size: 14px;
//           flex-shrink: 0;
//         }

//         .provider-label {
//           font-size: 14px;
//           font-weight: 600;
//           color: #111827;
//         }

//         .inline-block {
//           width: min(100%, 360px);
//         }
//       </style>

//       ${
//         isModal
//           ? `
//         <button class="primary-btn" type="button" id="open-trigger">
//           ${this.escapeHtml(this.buttonText)}
//         </button>

//         <div class="modal-overlay" id="overlay">
//           <div class="modal" role="dialog" aria-modal="true" aria-label="${this.escapeHtml(
//             this.title,
//           )}">
//             <button class="close-btn" type="button" id="close-trigger" aria-label="Close">×</button>
//             <h2 class="modal-title">${this.escapeHtml(this.title)}</h2>
//             <p class="modal-subtitle">${this.escapeHtml(this.subtitle)}</p>
//             <div class="provider-list">
//               ${this.renderProviderButtons()}
//             </div>
//           </div>
//         </div>
//       `
//           : `
//         <div class="buttons-wrap inline-block">
//           ${this.renderProviderButtons()}
//         </div>
//       `
//       }
//     `;
//   }

//   bindEvents() {
//     const shadow = this.shadowRoot;
//     if (!shadow) return;

//     const openTrigger = shadow.getElementById("open-trigger");
//     const closeTrigger = shadow.getElementById("close-trigger");
//     const overlay = shadow.getElementById("overlay");

//     if (openTrigger) {
//       openTrigger.addEventListener("click", () => {
//         if (overlay) overlay.classList.add("open");
//       });
//     }

//     if (closeTrigger) {
//       closeTrigger.addEventListener("click", () => {
//         if (overlay) overlay.classList.remove("open");
//       });
//     }

//     if (overlay) {
//       overlay.addEventListener("click", (event) => {
//         if (event.target === overlay) {
//           overlay.classList.remove("open");
//         }
//       });
//     }

//     shadow.querySelectorAll("[data-provider]").forEach((button) => {
//       button.addEventListener("click", (event) => {
//         const provider = event.currentTarget.getAttribute("data-provider");
//         if (!provider) return;
//         this.goLogin(provider);
//       });
//     });

//     document.addEventListener("keydown", (event) => {
//       if (event.key === "Escape" && overlay?.classList.contains("open")) {
//         overlay.classList.remove("open");
//       }
//     });
//   }

//   escapeHtml(value) {
//     return String(value)
//       .replaceAll("&", "&amp;")
//       .replaceAll("<", "&lt;")
//       .replaceAll(">", "&gt;")
//       .replaceAll('"', "&quot;")
//       .replaceAll("'", "&#039;");
//   }
// }

// if (!customElements.get("sso-login")) {
//   customElements.define("sso-login", SSOLogin);
// }

const DEFAULT_AUTH_BASE_URL = "https://casual-probably-dingo.ngrok-free.app";

class SSOLogin extends HTMLElement {
  connected = false;

  connectedCallback() {
    if (this.connected) return;
    this.connected = true;

    this.authBaseUrl = this.normalizeBaseUrl(
      this.getAttribute("auth-base-url") || DEFAULT_AUTH_BASE_URL,
    );

    this.appKey = this.getAttribute("app-key") || "";
    this.returnTo = this.getAttribute("return-to") || "/";
    this.providersAttr =
      this.getAttribute("providers") || "google,facebook,line";
    this.mode = this.getAttribute("mode") || "modal";
    this.title = this.getAttribute("title") || "Sign in";
    this.subtitle =
      this.getAttribute("subtitle") || "Choose how you want to continue";
    this.buttonText = this.getAttribute("button-text") || this.title;

    this.requestedProviders = this.providersAttr
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);

    this.providers = this.requestedProviders;
    this.appConfig = null;

    if (!this.authBaseUrl || !this.appKey) {
      this.renderError("sso-login: missing auth-base-url or app-key");
      return;
    }

    this.attachShadow({ mode: "open" });
    this.renderLoading();
    this.loadConfig();
  }

  normalizeBaseUrl(value) {
    return String(value || "").replace(/\/$/, "");
  }

  async loadConfig() {
    try {
      const url = new URL(`${this.authBaseUrl}/api/auth/apps/public-config`);
      url.searchParams.set("app_key", this.appKey);

      const res = await fetch(url.toString(), {
        method: "GET",
        cache: "no-store",
        headers: {
          "ngrok-skip-browser-warning": "true",
        },
      });

      const json = await res.json().catch(() => null);

      if (!res.ok || !json?.ok) {
        this.renderError(json?.message || "sso-login: app config not found");
        return;
      }

      const allowedProviders = Array.isArray(json.providers)
        ? json.providers
            .map((item) => String(item).trim().toLowerCase())
            .filter(Boolean)
        : [];

      /**
       * ใช้ intersection:
       * providers ที่เว็บลูกขอ ∩ providers ที่ Portal อนุญาต
       */
      this.providers = this.requestedProviders.filter((provider) =>
        allowedProviders.includes(provider),
      );

      this.appConfig = json.app || null;

      if (this.providers.length === 0) {
        this.renderError("sso-login: no provider is enabled for this app");
        return;
      }

      this.render();
      this.bindEvents();
    } catch (error) {
      console.error("sso-login config failed:", error);
      this.renderError("sso-login: failed to load app config");
    }
  }

  renderLoading() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: Inter, Arial, sans-serif;
          color: #111827;
        }

        .loading {
          font-size: 14px;
          color: #6b7280;
        }
      </style>

      <div class="loading">Loading sign in...</div>
    `;
  }

  renderError(message) {
    const safeMessage = this.escapeHtml(message);

    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = `
        <style>
          :host {
            display: inline-block;
            font-family: Inter, Arial, sans-serif;
          }

          .error {
            color: #dc2626;
            font-size: 14px;
            border: 1px solid #fecaca;
            background: #fef2f2;
            border-radius: 10px;
            padding: 10px 12px;
          }
        </style>

        <div class="error">${safeMessage}</div>
      `;
      return;
    }

    this.innerHTML = `<div style="color:red;font-family:Arial,sans-serif;">${safeMessage}</div>`;
  }

  getProviderLabel(provider) {
    const labels = {
      google: "Google",
      facebook: "Facebook",
      line: "LINE",
    };

    return labels[provider] || provider;
  }

  getProviderIcon(provider) {
    const icons = {
      google: "G",
      facebook: "f",
      line: "L",
    };

    return icons[provider] || "?";
  }

  buildLoginUrl(provider) {
    const url = new URL(`${this.authBaseUrl}/auth/login/${provider}`);

    url.searchParams.set("app_key", this.appKey);
    url.searchParams.set("return_to", this.returnTo);

    return url.toString();
  }

  goLogin(provider) {
    window.location.href = this.buildLoginUrl(provider);
  }

  renderProviderButtons() {
    return this.providers
      .map((provider) => {
        const label = this.getProviderLabel(provider);
        const icon = this.getProviderIcon(provider);

        return `
          <button class="provider-btn" data-provider="${this.escapeHtml(
            provider,
          )}" type="button">
            <span class="provider-icon">${this.escapeHtml(icon)}</span>
            <span class="provider-label">Continue with ${this.escapeHtml(
              label,
            )}</span>
          </button>
        `;
      })
      .join("");
  }

  render() {
    const isModal = this.mode === "modal";

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: inline-block;
          font-family: Inter, Arial, sans-serif;
          color: #111827;
        }

        .primary-btn {
          appearance: none;
          border: none;
          border-radius: 999px;
          padding: 12px 20px;
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          background: #111827;
          color: white;
          transition: opacity 0.2s ease, transform 0.2s ease;
        }

        .primary-btn:hover {
          opacity: 0.92;
        }

        .primary-btn:active {
          transform: translateY(1px);
        }

        .buttons-wrap {
          display: flex;
          flex-direction: column;
          gap: 12px;
          width: min(100%, 360px);
        }

        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(17, 24, 39, 0.55);
          display: none;
          align-items: center;
          justify-content: center;
          z-index: 999999;
          padding: 20px;
        }

        .modal-overlay.open {
          display: flex;
        }

        .modal {
          width: 100%;
          max-width: 420px;
          background: white;
          border-radius: 20px;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.2);
          padding: 22px;
          position: relative;
          box-sizing: border-box;
        }

        .close-btn {
          position: absolute;
          top: 14px;
          right: 14px;
          border: none;
          background: #f3f4f6;
          width: 34px;
          height: 34px;
          border-radius: 999px;
          cursor: pointer;
          font-size: 18px;
          line-height: 1;
        }

        .close-btn:hover {
          background: #e5e7eb;
        }

        .modal-title {
          margin: 0 36px 8px 0;
          font-size: 22px;
          font-weight: 700;
          color: #111827;
        }

        .modal-subtitle {
          margin: 0 0 18px 0;
          font-size: 14px;
          line-height: 1.6;
          color: #6b7280;
        }

        .provider-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .provider-btn {
          width: 100%;
          appearance: none;
          border: 1px solid #e5e7eb;
          background: white;
          border-radius: 14px;
          padding: 14px 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: background 0.2s ease, border-color 0.2s ease, transform 0.2s ease;
          text-align: left;
        }

        .provider-btn:hover {
          background: #f9fafb;
          border-color: #d1d5db;
        }

        .provider-btn:active {
          transform: translateY(1px);
        }

        .provider-icon {
          width: 30px;
          height: 30px;
          border-radius: 999px;
          background: #111827;
          color: white;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 14px;
          flex-shrink: 0;
        }

        .provider-label {
          font-size: 14px;
          font-weight: 600;
          color: #111827;
        }

        .inline-block {
          width: min(100%, 360px);
        }
      </style>

      ${
        isModal
          ? `
        <button class="primary-btn" type="button" id="open-trigger">
          ${this.escapeHtml(this.buttonText)}
        </button>

        <div class="modal-overlay" id="overlay">
          <div class="modal" role="dialog" aria-modal="true" aria-label="${this.escapeHtml(
            this.title,
          )}">
            <button class="close-btn" type="button" id="close-trigger" aria-label="Close">×</button>
            <h2 class="modal-title">${this.escapeHtml(this.title)}</h2>
            <p class="modal-subtitle">${this.escapeHtml(this.subtitle)}</p>
            <div class="provider-list">
              ${this.renderProviderButtons()}
            </div>
          </div>
        </div>
      `
          : `
        <div class="buttons-wrap inline-block">
          ${this.renderProviderButtons()}
        </div>
      `
      }
    `;
  }

  bindEvents() {
    const shadow = this.shadowRoot;
    if (!shadow) return;

    const openTrigger = shadow.getElementById("open-trigger");
    const closeTrigger = shadow.getElementById("close-trigger");
    const overlay = shadow.getElementById("overlay");

    if (openTrigger) {
      openTrigger.addEventListener("click", () => {
        if (overlay) overlay.classList.add("open");
      });
    }

    if (closeTrigger) {
      closeTrigger.addEventListener("click", () => {
        if (overlay) overlay.classList.remove("open");
      });
    }

    if (overlay) {
      overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
          overlay.classList.remove("open");
        }
      });
    }

    shadow.querySelectorAll("[data-provider]").forEach((button) => {
      button.addEventListener("click", (event) => {
        const provider = event.currentTarget.getAttribute("data-provider");
        if (!provider) return;
        this.goLogin(provider);
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && overlay?.classList.contains("open")) {
        overlay.classList.remove("open");
      }
    });
  }

  escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
}

if (!customElements.get("sso-login")) {
  customElements.define("sso-login", SSOLogin);
}
