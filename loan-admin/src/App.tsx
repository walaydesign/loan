import { Authenticated, GitHubBanner, Refine } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import {
  ErrorComponent,
  ThemedLayout,
  ThemedSider,
  useNotificationProvider,
} from "@refinedev/antd";
import "@refinedev/antd/dist/reset.css";

import routerProvider, {
  CatchAllNavigate,
  DocumentTitleHandler,
  NavigateToResource,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { App as AntdApp } from "antd";
import { HashRouter, Outlet, Route, Routes } from "react-router";
import { Header } from "./components/header";
import { ColorModeContextProvider } from "./contexts/color-mode";
import {
  BlogPostCreate,
  BlogPostEdit,
  BlogPostList,
  BlogPostShow,
} from "./pages/blog-posts";
import { SearchList, SearchShow } from "./pages/search";
import { ProcessingList, ProcessingCreate, ProcessingShow } from "./pages/processing";
import { SupplementList } from "./pages/supplement";
import { PendingList } from "./pages/pending";
import { OverdueList } from "./pages/overdue";
import { Line } from "./pages/line";
import { SecondList, SecondShow, SecondCreate } from "./pages/second";
import { CheckList, CheckShow, CheckScore, Check } from "./pages/check";
import {
  CategoryCreate,
  CategoryEdit,
  CategoryList,
  CategoryShow,
} from "./pages/categories";
import { ForgotPassword } from "./pages/forgotPassword";
import { ResetPassword } from "./pages/resetPassword";
import { Login } from "./pages/login";
import { Register } from "./pages/register";
import { authProvider } from "./providers/auth";
import { dataProvider } from "./providers/data";
import { ConfigProvider } from "antd";
import en_GB from "antd/locale/en_GB";

// import './css/bootstrap.css'
import "bootstrap/dist/css/bootstrap.min.css";
import './css/style.css';

const CustomTitle = () => {
  return (
    <a
      href={import.meta.env.BASE_URL}
      style={{
        display: "block",
        margin: "0 auto",
        textDecoration: "none",
        paddingTop: 12,
        marginBottom: 16,
      }}
    >
      <img
        src={`${import.meta.env.BASE_URL}logo.png`}
        alt="Heibai Pay"
        style={{
          width: 100,
          height: "auto",
        }}
      />
    </a>
  );
};

function App() {
  return (
    <HashRouter>
      <RefineKbarProvider>
        <AntdApp>
          <ConfigProvider
            locale={en_GB}
            theme={{
              token: {
                colorPrimary: "#FD9B2B", // primary color
              },
            }}
          >
            <DevtoolsProvider>
              <Refine
                dataProvider={dataProvider}
                notificationProvider={useNotificationProvider}
                routerProvider={routerProvider}
                authProvider={authProvider}
                resources={[
                  {
                    name: "blog_posts",
                    list: "/blog-posts",
                    create: "/blog-posts/create",
                    edit: "/blog-posts/edit/:id",
                    show: "/blog-posts/show/:id",
                    meta: {
                      canDelete: true,
                      label: "Daily Disbursement Report",
                    },
                  },
                  {
                    name: "posts",
                    list: "/search",
                    show: "/search/show/:id",
                    meta: {
                      canDelete: false,
                      label: "Case Summary Query",
                    },
                  },
                  {
                    name: "processing",
                    list: "/processing",
                    create: "/processing/create",
                    show: "/processing/show/:id",
                    meta: {
                      canDelete: true,
                      label: "Loan Application Processing",
                    },
                  },
                  {
                    name: "check",
                    list: "/check",
                    show: "/check/show/:id",
                    edit: "/check/score/:id",
                    meta: {
                      canDelete: true,
                      label: "Credit Review Cases",
                    },
                  },
                  {
                    name: "supplement",
                    list: "/supplement",
                    meta: {
                      canDelete: false,
                      label: "Supplemental Guarantee Cases",
                    },
                  },
                  {
                    name: "pending",
                    list: "/pending",
                    meta: {
                      canDelete: false,
                      label: "Pending Supplement Cases",
                    },
                  },
                  {
                    name: "overdue",
                    list: "/overdue",
                    meta: {
                      canDelete: false,
                      label: "Overdue Cases",
                    },
                  },
                  {
                    name: "second",
                    list: "/second",
                    create: "/second/create",
                    show: "/second/show/:id",
                    meta: {
                      canDelete: false,
                      label: "Second Mortgage",
                    },
                  },
                ]}
                options={{
                  syncWithLocation: true,
                  warnWhenUnsavedChanges: true,
                  projectId: "iyc99h-9H8wlr-1CTmV9",
                }}
              >
                <Routes>
                  <Route
                    element={
                      <Authenticated
                        key="authenticated-inner"
                        fallback={<CatchAllNavigate to="/login" />}
                      >
                        <ThemedLayout
                          Header={Header}
                          Sider={(props) => (
                            <ThemedSider {...props} fixed Title={CustomTitle} />
                          )}
                        >
                          <Outlet />
                        </ThemedLayout>
                      </Authenticated>
                    }
                  >
                    <Route
                      index
                      element={<NavigateToResource resource="blog_posts" />}
                    />
                    <Route path="/blog-posts">
                      <Route index element={<BlogPostList />} />
                      <Route path="create" element={<BlogPostCreate />} />
                      <Route path="edit/:id" element={<BlogPostEdit />} />
                      <Route path="show/:id" element={<BlogPostShow />} />
                    </Route>
                    <Route path="/search">
                      <Route index element={<SearchList />} />
                      <Route path="show/:id" element={<SearchShow />} />
                    </Route>
                    <Route path="/processing">
                      <Route index element={<ProcessingList />} />
                      <Route path="create" element={<ProcessingCreate />} />
                      <Route path="show/:id" element={<ProcessingShow />} />
                    </Route>
                    <Route path="/check">
                      <Route index element={<CheckList />} />
                      <Route path="show/:id" element={<CheckShow />} />
                      <Route path="score/:id" element={<CheckScore />} />
                      <Route path="check/:id" element={<Check />} />
                    </Route>
                    <Route path="/supplement">
                      <Route index element={<SupplementList />} />
                    </Route>
                    <Route path="/pending">
                      <Route index element={<PendingList />} />
                    </Route>
                    <Route path="/overdue">
                      <Route index element={<OverdueList />} />
                    </Route>
                    <Route path="/second">
                      <Route index element={<SecondList />} />
                      <Route path="create" element={<SecondCreate />} />
                      <Route path="show/:id" element={<SecondShow />} />
                    </Route>
                    <Route path="*" element={<ErrorComponent />} />
                  </Route>
                  <Route
                    element={
                      <Authenticated
                        key="authenticated-outer"
                        fallback={<Outlet />}
                      >
                        <NavigateToResource />
                      </Authenticated>
                    }
                  >
                    <Route path="/login" element={<Login />} />
                    <Route path="/register" element={<Register />} />
                    <Route
                      path="/forgot-password"
                      element={<ForgotPassword />}
                    />
                  </Route>
                  <Route path="/reset-password" element={<ResetPassword />} />
                </Routes>

                <RefineKbar />
                <UnsavedChangesNotifier />
                <DocumentTitleHandler />
              </Refine>
            </DevtoolsProvider>
          </ConfigProvider>
        </AntdApp>
      </RefineKbarProvider>
    </HashRouter>
  );
}

export default App;
