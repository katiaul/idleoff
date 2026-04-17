import type { Component } from "vue";
import IndexPage from "./index-page.vue";

const pages: Component[] = [IndexPage];

export default function usePages() {
  return pages;
}
