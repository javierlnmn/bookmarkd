import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["list"];

  toggle() {
    this.listTarget.classList.toggle("hidden");
    this.listTarget.removeAttribute("data-upwards");

    const { bottom } = this.listTarget.getBoundingClientRect();
    this.listTarget.toggleAttribute(
      "data-upwards",
      bottom > window.innerHeight,
    );
  }

  hide() {
    this.listTarget.classList.add("hidden");
    this.listTarget.classList.remove("flex");
  }
}
