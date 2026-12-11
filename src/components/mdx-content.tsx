import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import rehypePrettyCode from "rehype-pretty-code";
import type { Element, Root, Text } from "hast";
import { visit } from "unist-util-visit";
import { mdxComponents } from "@/components/mdx-components";

// rehype-pretty-code emits the code title as its own element. Move it onto the
// <pre> as data-code-title so CodeBlock can render the title row with Copy.
function rehypeCodeTitle() {
  return (tree: Root) => {
    visit(tree, "element", (node: Element, index, parent) => {
      if (
        !parent ||
        index === undefined ||
        node.properties?.["data-rehype-pretty-code-title"] === undefined
      ) {
        return;
      }

      const nextNode = parent.children[index + 1];

      if (
        !nextNode ||
        nextNode.type !== "element" ||
        nextNode.tagName !== "pre"
      ) {
        return;
      }

      const title = node.children
        .filter((child): child is Text => child.type === "text")
        .map((child) => child.value)
        .join("");

      nextNode.properties["data-code-title"] = title;
      parent.children.splice(index, 1);
    });
  };
}

export function MdxContent({ source }: { source: string }) {
  return (
    <MDXRemote
      source={source}
      components={mdxComponents}
      options={{
        mdxOptions: {
          remarkPlugins: [remarkGfm],
          rehypePlugins: [
            [
              rehypePrettyCode,
              {
                keepBackground: false,
                theme: {
                  dark: "github-dark",
                  light: "github-light",
                },
              },
            ],
            rehypeCodeTitle,
          ],
        },
      }}
    />
  );
}
