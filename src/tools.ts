import { Tool } from "@modelcontextprotocol/sdk/types.js";

export const tools: Tool[] = [
  // ── Products ──────────────────────────────────────────────────────────────
  {
    name: "aha_list_products",
    description: "List all Aha! products/workspaces",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "number", description: "Page number (default 1)" },
        per_page: { type: "number", description: "Results per page (max 200, default 100)" },
      },
    },
  },
  {
    name: "aha_get_product",
    description: "Get a specific Aha! product by ID or key (e.g. PRJ1)",
    inputSchema: {
      type: "object",
      required: ["product_id"],
      properties: {
        product_id: { type: "string", description: "Product ID or key" },
      },
    },
  },

  // ── Features ──────────────────────────────────────────────────────────────
  {
    name: "aha_list_features",
    description: "List features in a product, release, or epic",
    inputSchema: {
      type: "object",
      properties: {
        product_id: { type: "string", description: "Filter by product ID/key" },
        release_id: { type: "string", description: "Filter by release ID/reference" },
        epic_id: { type: "string", description: "Filter by epic ID/reference" },
        q: { type: "string", description: "Search by name" },
        updated_since: { type: "string", description: "ISO8601 timestamp filter" },
        tag: { type: "string", description: "Filter by tag" },
        assigned_to_user: { type: "string", description: "Filter by user ID or email" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_feature",
    description: "Get a specific feature by reference number (e.g. PRJ1-42)",
    inputSchema: {
      type: "object",
      required: ["feature_id"],
      properties: {
        feature_id: { type: "string", description: "Feature reference number or ID" },
      },
    },
  },
  {
    name: "aha_create_feature",
    description: "Create a new feature under a release",
    inputSchema: {
      type: "object",
      required: ["release_id", "name"],
      properties: {
        release_id: { type: "string", description: "Release ID or reference (e.g. PRJ1-R-1)" },
        name: { type: "string" },
        description: { type: "string" },
        workflow_status: { type: "string", description: "Workflow status name (case-sensitive)" },
        assigned_to_user: { type: "string", description: "Assignee email or ID" },
        tags: { type: "array", items: { type: "string" } },
        initiative_id: { type: "string", description: "Link to initiative by ID" },
        custom_fields: { type: "object", description: "Custom field key/value pairs" },
        disable_mailers: { type: "boolean", description: "Suppress email notifications" },
      },
    },
  },
  {
    name: "aha_update_feature",
    description: "Update an existing feature",
    inputSchema: {
      type: "object",
      required: ["feature_id"],
      properties: {
        feature_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
        workflow_status: { type: "string" },
        assigned_to_user: { type: "string" },
        tags: { type: "array", items: { type: "string" } },
        initiative_id: { type: "string" },
        release_id: { type: "string", description: "Move to a different release" },
        custom_fields: { type: "object" },
      },
    },
  },
  {
    name: "aha_delete_feature",
    description: "Delete a feature",
    inputSchema: {
      type: "object",
      required: ["feature_id"],
      properties: {
        feature_id: { type: "string" },
      },
    },
  },

  // ── Releases ──────────────────────────────────────────────────────────────
  {
    name: "aha_list_releases",
    description: "List releases for a product",
    inputSchema: {
      type: "object",
      required: ["product_id"],
      properties: {
        product_id: { type: "string" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_release",
    description: "Get a specific release",
    inputSchema: {
      type: "object",
      required: ["release_id"],
      properties: {
        release_id: { type: "string", description: "Release ID or reference (e.g. PRJ1-R-2)" },
      },
    },
  },
  {
    name: "aha_create_release",
    description: "Create a new release under a product",
    inputSchema: {
      type: "object",
      required: ["product_id", "name"],
      properties: {
        product_id: { type: "string" },
        name: { type: "string" },
        release_date: { type: "string", description: "Date in YYYY-MM-DD format" },
        description: { type: "string" },
      },
    },
  },
  {
    name: "aha_update_release",
    description: "Update an existing release",
    inputSchema: {
      type: "object",
      required: ["release_id"],
      properties: {
        release_id: { type: "string" },
        name: { type: "string" },
        release_date: { type: "string" },
        description: { type: "string" },
      },
    },
  },

  // ── Epics ─────────────────────────────────────────────────────────────────
  {
    name: "aha_list_epics",
    description: "List epics in a product or release",
    inputSchema: {
      type: "object",
      properties: {
        product_id: { type: "string" },
        release_id: { type: "string" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_epic",
    description: "Get a specific epic",
    inputSchema: {
      type: "object",
      required: ["epic_id"],
      properties: {
        epic_id: { type: "string" },
      },
    },
  },
  {
    name: "aha_create_epic",
    description: "Create a new epic under a release",
    inputSchema: {
      type: "object",
      required: ["release_id", "name"],
      properties: {
        release_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
      },
    },
  },
  {
    name: "aha_update_epic",
    description: "Update an existing epic",
    inputSchema: {
      type: "object",
      required: ["epic_id"],
      properties: {
        epic_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
      },
    },
  },

  // ── Initiatives ───────────────────────────────────────────────────────────
  {
    name: "aha_list_initiatives",
    description: "List initiatives for a product",
    inputSchema: {
      type: "object",
      required: ["product_id"],
      properties: {
        product_id: { type: "string" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_initiative",
    description: "Get a specific initiative",
    inputSchema: {
      type: "object",
      required: ["initiative_id"],
      properties: {
        initiative_id: { type: "string" },
      },
    },
  },
  {
    name: "aha_create_initiative",
    description: "Create a new initiative under a product",
    inputSchema: {
      type: "object",
      required: ["product_id", "name"],
      properties: {
        product_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
        color: { type: "string", description: "Hex color e.g. #FF5733" },
      },
    },
  },
  {
    name: "aha_update_initiative",
    description: "Update an existing initiative",
    inputSchema: {
      type: "object",
      required: ["initiative_id"],
      properties: {
        initiative_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
        color: { type: "string" },
      },
    },
  },

  // ── Goals ─────────────────────────────────────────────────────────────────
  {
    name: "aha_list_goals",
    description: "List goals for a product",
    inputSchema: {
      type: "object",
      required: ["product_id"],
      properties: {
        product_id: { type: "string" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_goal",
    description: "Get a specific goal",
    inputSchema: {
      type: "object",
      required: ["goal_id"],
      properties: {
        goal_id: { type: "string" },
      },
    },
  },
  {
    name: "aha_create_goal",
    description: "Create a new goal under a product",
    inputSchema: {
      type: "object",
      required: ["product_id", "name"],
      properties: {
        product_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
      },
    },
  },
  {
    name: "aha_update_goal",
    description: "Update an existing goal",
    inputSchema: {
      type: "object",
      required: ["goal_id"],
      properties: {
        goal_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
      },
    },
  },

  // ── Ideas ─────────────────────────────────────────────────────────────────
  {
    name: "aha_list_ideas",
    description: "List ideas for a product",
    inputSchema: {
      type: "object",
      required: ["product_id"],
      properties: {
        product_id: { type: "string" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_idea",
    description: "Get a specific idea",
    inputSchema: {
      type: "object",
      required: ["idea_id"],
      properties: {
        idea_id: { type: "string" },
      },
    },
  },
  {
    name: "aha_create_idea",
    description: "Create a new idea under a product",
    inputSchema: {
      type: "object",
      required: ["product_id", "name"],
      properties: {
        product_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
      },
    },
  },
  {
    name: "aha_update_idea",
    description: "Update an existing idea",
    inputSchema: {
      type: "object",
      required: ["idea_id"],
      properties: {
        idea_id: { type: "string" },
        name: { type: "string" },
        description: { type: "string" },
      },
    },
  },

  // ── Comments ──────────────────────────────────────────────────────────────
  {
    name: "aha_list_comments",
    description: "List comments on a feature, epic, initiative, idea, or release",
    inputSchema: {
      type: "object",
      required: ["record_type", "record_id"],
      properties: {
        record_type: {
          type: "string",
          enum: ["features", "epics", "initiatives", "ideas", "releases"],
          description: "The type of record to fetch comments for",
        },
        record_id: { type: "string", description: "Record ID or reference number" },
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_create_comment",
    description: "Create a comment on a feature, epic, initiative, idea, or release",
    inputSchema: {
      type: "object",
      required: ["record_type", "record_id", "body"],
      properties: {
        record_type: {
          type: "string",
          enum: ["features", "epics", "initiatives", "ideas", "releases"],
        },
        record_id: { type: "string" },
        body: { type: "string", description: "Comment text (HTML supported)" },
      },
    },
  },
  {
    name: "aha_delete_comment",
    description: "Delete a comment",
    inputSchema: {
      type: "object",
      required: ["comment_id"],
      properties: {
        comment_id: { type: "string" },
      },
    },
  },

  // ── Users ─────────────────────────────────────────────────────────────────
  {
    name: "aha_list_users",
    description: "List all users in the Aha! account",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },
  {
    name: "aha_get_user",
    description: "Get a specific user by ID",
    inputSchema: {
      type: "object",
      required: ["user_id"],
      properties: {
        user_id: { type: "string" },
      },
    },
  },

  // ── Custom Fields ─────────────────────────────────────────────────────────
  {
    name: "aha_list_custom_fields",
    description: "List all custom fields defined in the account",
    inputSchema: {
      type: "object",
      properties: {
        page: { type: "number" },
        per_page: { type: "number" },
      },
    },
  },

  // ── Reports ───────────────────────────────────────────────────────────────
  {
    name: "aha_get_report",
    description: "Fetch a saved custom report by ID (list or pivot view)",
    inputSchema: {
      type: "object",
      required: ["report_id"],
      properties: {
        report_id: { type: "string" },
        view: {
          type: "string",
          enum: ["list", "pivot"],
          description: "Report view type (default: list)",
        },
      },
    },
  },
];
