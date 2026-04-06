import { ahaRequest } from "./client.js";

type Args = Record<string, any>;

function paginationQuery(args: Args): Record<string, string> {
  const q: Record<string, string> = {};
  if (args.page) q.page = String(args.page);
  q.per_page = String(args.per_page ?? 100);
  return q;
}

export async function handleTool(name: string, args: Args): Promise<any> {
  switch (name) {
    // ── Products ────────────────────────────────────────────────────────────
    case "aha_list_products":
      return ahaRequest("GET", "/products", undefined, paginationQuery(args));

    case "aha_get_product":
      return ahaRequest("GET", `/products/${args.product_id}`);

    // ── Features ────────────────────────────────────────────────────────────
    case "aha_list_features": {
      let path: string;
      if (args.epic_id) path = `/epics/${args.epic_id}/features`;
      else if (args.release_id) path = `/releases/${args.release_id}/features`;
      else if (args.product_id) path = `/products/${args.product_id}/features`;
      else throw new Error("Provide product_id, release_id, or epic_id");

      const q = paginationQuery(args);
      if (args.q) q.q = args.q;
      if (args.updated_since) q.updated_since = args.updated_since;
      if (args.tag) q.tag = args.tag;
      if (args.assigned_to_user) q.assigned_to_user = args.assigned_to_user;
      return ahaRequest("GET", path, undefined, q);
    }

    case "aha_get_feature":
      return ahaRequest("GET", `/features/${args.feature_id}`);

    case "aha_create_feature": {
      const body: any = { name: args.name };
      if (args.description) body.description = args.description;
      if (args.workflow_status) body.workflow_status = { name: args.workflow_status };
      if (args.assigned_to_user) body.assigned_to_user = { email: args.assigned_to_user };
      if (args.tags) body.tags = args.tags;
      if (args.initiative_id) body.initiative = { id: args.initiative_id };
      if (args.custom_fields) body.custom_fields = args.custom_fields;

      const q: Record<string, string> = {};
      if (args.disable_mailers) q.disable_mailers = "true";
      return ahaRequest("POST", `/releases/${args.release_id}/features`, { feature: body }, q);
    }

    case "aha_update_feature": {
      const body: any = {};
      if (args.name) body.name = args.name;
      if (args.description) body.description = args.description;
      if (args.workflow_status) body.workflow_status = { name: args.workflow_status };
      if (args.assigned_to_user) body.assigned_to_user = { email: args.assigned_to_user };
      if (args.tags) body.tags = args.tags;
      if (args.initiative_id) body.initiative = { id: args.initiative_id };
      if (args.release_id) body.release = { id: args.release_id };
      if (args.custom_fields) body.custom_fields = args.custom_fields;
      return ahaRequest("PUT", `/features/${args.feature_id}`, { feature: body });
    }

    case "aha_delete_feature":
      return ahaRequest("DELETE", `/features/${args.feature_id}`);

    // ── Releases ────────────────────────────────────────────────────────────
    case "aha_list_releases":
      return ahaRequest("GET", `/products/${args.product_id}/releases`, undefined, paginationQuery(args));

    case "aha_get_release":
      return ahaRequest("GET", `/releases/${args.release_id}`);

    case "aha_create_release": {
      const body: any = { name: args.name };
      if (args.release_date) body.release_date = args.release_date;
      if (args.description) body.description = args.description;
      return ahaRequest("POST", `/products/${args.product_id}/releases`, { release: body });
    }

    case "aha_update_release": {
      const body: any = {};
      if (args.name) body.name = args.name;
      if (args.release_date) body.release_date = args.release_date;
      if (args.description) body.description = args.description;
      return ahaRequest("PUT", `/releases/${args.release_id}`, { release: body });
    }

    // ── Epics ────────────────────────────────────────────────────────────────
    case "aha_list_epics": {
      let path: string;
      if (args.release_id) path = `/releases/${args.release_id}/epics`;
      else if (args.product_id) path = `/products/${args.product_id}/epics`;
      else throw new Error("Provide product_id or release_id");
      return ahaRequest("GET", path, undefined, paginationQuery(args));
    }

    case "aha_get_epic":
      return ahaRequest("GET", `/epics/${args.epic_id}`);

    case "aha_create_epic": {
      const body: any = { name: args.name };
      if (args.description) body.description = args.description;
      return ahaRequest("POST", `/releases/${args.release_id}/epics`, { epic: body });
    }

    case "aha_update_epic": {
      const body: any = {};
      if (args.name) body.name = args.name;
      if (args.description) body.description = args.description;
      return ahaRequest("PUT", `/epics/${args.epic_id}`, { epic: body });
    }

    // ── Initiatives ──────────────────────────────────────────────────────────
    case "aha_list_initiatives":
      return ahaRequest("GET", `/products/${args.product_id}/initiatives`, undefined, paginationQuery(args));

    case "aha_get_initiative":
      return ahaRequest("GET", `/initiatives/${args.initiative_id}`);

    case "aha_create_initiative": {
      const body: any = { name: args.name };
      if (args.description) body.description = args.description;
      if (args.color) body.color = args.color;
      return ahaRequest("POST", `/products/${args.product_id}/initiatives`, { initiative: body });
    }

    case "aha_update_initiative": {
      const body: any = {};
      if (args.name) body.name = args.name;
      if (args.description) body.description = args.description;
      if (args.color) body.color = args.color;
      return ahaRequest("PUT", `/initiatives/${args.initiative_id}`, { initiative: body });
    }

    // ── Goals ────────────────────────────────────────────────────────────────
    case "aha_list_goals":
      return ahaRequest("GET", `/products/${args.product_id}/goals`, undefined, paginationQuery(args));

    case "aha_get_goal":
      return ahaRequest("GET", `/goals/${args.goal_id}`);

    case "aha_create_goal": {
      const body: any = { name: args.name };
      if (args.description) body.description = args.description;
      return ahaRequest("POST", `/products/${args.product_id}/goals`, { goal: body });
    }

    case "aha_update_goal": {
      const body: any = {};
      if (args.name) body.name = args.name;
      if (args.description) body.description = args.description;
      return ahaRequest("PUT", `/goals/${args.goal_id}`, { goal: body });
    }

    // ── Ideas ────────────────────────────────────────────────────────────────
    case "aha_list_ideas":
      return ahaRequest("GET", `/products/${args.product_id}/ideas`, undefined, paginationQuery(args));

    case "aha_get_idea":
      return ahaRequest("GET", `/ideas/${args.idea_id}`);

    case "aha_create_idea": {
      const body: any = { name: args.name };
      if (args.description) body.description = args.description;
      return ahaRequest("POST", `/products/${args.product_id}/ideas`, { idea: body });
    }

    case "aha_update_idea": {
      const body: any = {};
      if (args.name) body.name = args.name;
      if (args.description) body.description = args.description;
      return ahaRequest("PUT", `/ideas/${args.idea_id}`, { idea: body });
    }

    // ── Comments ─────────────────────────────────────────────────────────────
    case "aha_list_comments":
      return ahaRequest(
        "GET",
        `/${args.record_type}/${args.record_id}/comments`,
        undefined,
        paginationQuery(args)
      );

    case "aha_create_comment":
      return ahaRequest(
        "POST",
        `/${args.record_type}/${args.record_id}/comments`,
        { comment: { body: args.body } }
      );

    case "aha_delete_comment":
      return ahaRequest("DELETE", `/comments/${args.comment_id}`);

    // ── Users ─────────────────────────────────────────────────────────────────
    case "aha_list_users":
      return ahaRequest("GET", "/users", undefined, paginationQuery(args));

    case "aha_get_user":
      return ahaRequest("GET", `/users/${args.user_id}`);

    // ── Custom Fields ─────────────────────────────────────────────────────────
    case "aha_list_custom_fields":
      return ahaRequest("GET", "/custom_fields", undefined, paginationQuery(args));

    // ── Reports ───────────────────────────────────────────────────────────────
    case "aha_get_report": {
      const view = args.view ?? "list";
      return ahaRequest("GET", `/custom_reports/${args.report_id}/${view}`);
    }

    default:
      throw new Error(`Unknown tool: ${name}`);
  }
}
