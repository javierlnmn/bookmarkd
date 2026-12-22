import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["list"];

  connect() {
    document.addEventListener("pointerdown", this.hideOnOutsideClick);
  }

  disconnect() {
    document.removeEventListener("pointerdown", this.hideOnOutsideClick);
  }

  toggle(event) {
    this.toggleButton = event.currentTarget;

    const isHidden = this.listTarget.classList.toggle("hidden");
    if (isHidden) return;

    this.listTarget.removeAttribute("data-upwards");

    const { bottom } = this.listTarget.getBoundingClientRect();
    this.listTarget.toggleAttribute(
      "data-upwards",
      bottom > window.innerHeight,
    );
  }

  hide() {
    this.listTarget.classList.add("hidden");
  }

  hideOnOutsideClick = ({ target }) => {
    if (
      this.listTarget.contains(target) ||
      this.toggleButton?.contains(target)
    ) {
      return;
    }

    this.hide();
  };
}
