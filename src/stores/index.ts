import { ref } from "vue";

const store = {
  page: ref<number>(0),
};

export default function useStore() {
  return store;
}
