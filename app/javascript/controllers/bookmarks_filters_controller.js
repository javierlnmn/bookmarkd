import { Controller } from "@hotwired/stimulus";

export default class extends Controller {
  static targets = ["searchbar", "tag", "bookmark", "folder"];

  searchbar() {
    const value = this.searchbarTarget.value.toLowerCase();

    for (const item of [...this.bookmarkTargets, ...this.folderTargets]) {
      const matches = item.dataset.searchText.toLowerCase().includes(value);
      item.classList.toggle("hidden", !matches);
    }
  }

  tagsFilter() {
    const selectedTagNames = this.tagTargets
      .filter((checkbox) => checkbox.checked)
      .map((checkbox) => checkbox.dataset.tagName);

    if (selectedTagNames.length <= 0) {
      this.bookmarkTargets.forEach((bm) => bm.classList.remove("hidden"));
      return;
    }

    const bookmarks = this.bookmarkTargets.map((bm) => ({
      bookmarkRef: bm,
      tags: [
        ...bm
          .querySelector("[data-bookmark-tags]")
          .querySelectorAll("[data-tag-name]"),
      ].map((tagEl) => tagEl.dataset.tagName),
    }));

    for (const bm of bookmarks) {
      if (!bm.tags.some((tag) => selectedTagNames.includes(tag))) {
        bm.bookmarkRef.classList.add("hidden");
      } else {
        bm.bookmarkRef.classList.remove("hidden");
      }
    }
  }

  tagsReset() {
    this.tagTargets.forEach((tagCb) => {
      tagCb.checked = false;
    });

    this.tagsFilter();
  }
}
