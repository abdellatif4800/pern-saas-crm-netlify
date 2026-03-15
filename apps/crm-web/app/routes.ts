import {
  type RouteConfig,
  route,
  index,
  layout,
} from "@react-router/dev/routes";
// import { flatRoutes } from "@react-router/fs-routes";

export default [
  route("/signin", "./routes/signin.tsx"),

  layout("./routes/layouts/mainLayout.tsx", [
    index("./routes/work.tsx"),
    route("contacts", "./routes/contacts.tsx"),
    route("deals", "./routes/deals.tsx"),

    //admin
    layout("./routes/layouts/adminLayout.tsx", [
      route("admin", "./routes/admin.tsx"),
      route("billing", "./routes/billing.tsx"),
      route("pipeline", "./routes/pipeline.tsx"),
      route("employees", "./routes/employees.tsx"),
    ]),
  ]),
] satisfies RouteConfig;

// export default flatRoutes() satisfies RouteConfig;
