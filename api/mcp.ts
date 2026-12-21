import { createMcpHandler } from "mcp-handler";
import { z } from "zod";

const handler = createMcpHandler((server) => {
  server.registerTool(
    "connector_status",
    {
      description:
        "Check whether the Webnovel/Inkstone connector is configured. This initial version can prepare chapter content but does not claim to access or publish to an Inkstone account.",
      inputSchema: z.object({})
    },
    async () => ({
      content: [
        {
          type: "text",
          text: [
            "Webnovel MCP server is online.",
            "Status: scaffold mode.",
            "Chapter preparation is available.",
            "Direct Inkstone account access and publishing are not configured or verified yet.",
            "Do not provide account passwords or OTP codes to this server."
          ].join("\n")
        }
      ])
    })
  );

  server.registerTool(
    "prepare_chapter",
    {
      description:
        "Prepare and format a Webnovel chapter for review. This tool does not upload or publish it.",
      inputSchema: z.object({
        novel_title: z.string().min(1).max(200),
        chapter_number: z.number().int().positive(),
        chapter_title: z.string().min(1).max(200),
        chapter_content: z.string().min(1).max(50000),
        author_note: z.string().max(2000).optional()
      })
    },
    async ({ novel_title, chapter_number, chapter_title, chapter_content, author_note }) => {
      const cleanContent = chapter_content
        .replace(/\r\n/g, "\n")
        .replace(/[ \t]+\n/g, "\n")
        .trim();

      const preview = [
        `Novel: ${novel_title}`,
        `Chapter ${chapter_number}: ${chapter_title}`,
        "",
        cleanContent,
        ...(author_note ? ["", "Author's Note", author_note.trim()] : [])
      ].join("\n");

      return {
        content: [
          {
            type: "text",
            text:
              "Chapter prepared for review. Nothing has been sent to Webnovel or Inkstone.\n\n" +
              preview
          }
        ]
      };
    }
  );
});

export { handler as GET, handler as POST };
