import { declareValuePlugin, PluginKind } from "@stryker-mutator/api/plugin";



const MACROS = new Set(["defineEmits", "defineExpose", "defineModel", "defineOptions", "defineProps", "withDefaults"]);

export const strykerPlugins = [
  declareValuePlugin(PluginKind.Ignore, "react", {
    shouldIgnore({ node, parent }) {
      return node.type === "ArrayExpression" && !node.elements.length && /^use\w*Effect$/.test(parent.callee?.name)
        ? "An effect with a dependency that never changes runs as often as one without any: once."
        : undefined;
    },
  }),
  declareValuePlugin(PluginKind.Ignore, "vue", {
    shouldIgnore({ node }) {
      const { callee } = node.type === "ExpressionStatement" ? node.expression : node;

      return MACROS.has(callee?.name)
        ? "Vue compiles its macros away, so they have to stay where they are, with plain options."
        : undefined;
    },
  }),
];
