export class UcrSignage extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          /* 3. Variables CSS para personalización */
          --bg-color: var(--ucr-bg, #0b3d91);
          --text-color: var(--ucr-text, #ffffff);
          --accent: var(--ucr-accent, #4dcde0);
          --footer-bg: var(--ucr-footer, #d1d1d1);
        }

        .sign-container {
          width: 420px;
          background-color: var(--bg-color);
          border-radius: 16px;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
          display: flex;
          flex-direction: column;
          overflow: hidden; /* Mantiene el diseño limpio */
        }

        .content {
          display: flex;
          flex-direction: column;
          padding-bottom: 10px; /* Evita que el último ítem pegue con el arco */
        }

        /* Estilo para el contenido inyectado vía Slots */
        ::slotted([slot="items"]) {
          display: flex !important;
          justify-content: space-between;
          align-items: center;
          padding: 18px 30px;
          color: var(--text-color);
          font-family: 'Segoe UI', Roboto, sans-serif;
          font-size: 1.1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
          cursor: pointer;
        }

        ::slotted([slot="items"]:hover) {
          background: rgba(255, 255, 255, 0.1);
          color: var(--accent) !important;
          padding-left: 40px;
        }

        .bottom-arc {
          background-color: var(--footer-bg);
          padding: 25px 0;
          text-align: center;
          position: relative;
        }

        /* El arco decorativo */
        .bottom-arc::before {
          content: '';
          position: absolute;
          top: -25px;
          left: 0;
          width: 100%;
          height: 50px;
          background-color: var(--bg-color);
          border-radius: 0 0 50% 50%;
        }

        .ucr-logo {
          font-family: 'Times New Roman', serif;
          font-size: 2.8rem;
          color: var(--bg-color);
          margin: 0;
          position: relative;
          z-index: 1;
          font-weight: bold;
          letter-spacing: 2px;
        }
      </style>

      <div class="sign-container" part="main-container">
        <div class="content" part="items-container">
          <slot name="items"></slot>
        </div>
        <div class="bottom-arc" part="footer-arc">
          <h1 class="ucr-logo">UCR</h1>
        </div>
      </div>
    `;
  }
}

customElements.define('ucr-signage', UcrSignage);