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
        display: "flex",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        textDecoration: "none",
        marginTop: 24,
        marginBottom: 16,
      }}
    >
      <svg width="90" height="24" viewBox="0 0 60 16" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M59.9999 7.96018C59.9999 9.68539 59.6644 11.1407 58.9935 12.3262C58.3226 13.5066 57.4171 14.402 56.2771 15.0124C55.137 15.6177 53.8658 15.9204 52.4634 15.9204C51.051 15.9204 49.7747 15.6152 48.6347 15.0048C47.4997 14.3894 46.5967 13.4914 45.9258 12.311C45.2599 11.1256 44.927 9.6753 44.927 7.96018C44.927 6.23497 45.2599 4.78216 45.9258 3.60175C46.5967 2.4163 47.4997 1.52091 48.6347 0.915572C49.7747 0.305191 51.051 0 52.4634 0C53.8658 0 55.137 0.305191 56.2771 0.915572C57.4171 1.52091 58.3226 2.4163 58.9935 3.60175C59.6644 4.78216 59.9999 6.23497 59.9999 7.96018ZM55.6717 7.96018C55.6717 7.032 55.5481 6.2501 55.301 5.6145C55.0588 4.97385 54.6981 4.48958 54.2189 4.16169C53.7447 3.82876 53.1596 3.66229 52.4634 3.66229C51.7673 3.66229 51.1796 3.82876 50.7004 4.16169C50.2262 4.48958 49.8655 4.97385 49.6184 5.6145C49.3762 6.2501 49.2552 7.032 49.2552 7.96018C49.2552 8.88836 49.3762 9.67278 49.6184 10.3134C49.8655 10.949 50.2262 11.4333 50.7004 11.7662C51.1796 12.0941 51.7673 12.2581 52.4634 12.2581C53.1596 12.2581 53.7447 12.0941 54.2189 11.7662C54.6981 11.4333 55.0588 10.949 55.301 10.3134C55.5481 9.67278 55.6717 8.88836 55.6717 7.96018Z" fill="#FD9B2B"/>
        <path d="M38.592 5.32697C38.5265 5.05961 38.423 4.82504 38.2818 4.62326C38.1405 4.41644 37.964 4.2424 37.7521 4.10116C37.5453 3.95487 37.3032 3.84641 37.0257 3.77579C36.7533 3.70012 36.4532 3.66229 36.1253 3.66229C35.4191 3.66229 34.8162 3.83128 34.3168 4.16926C33.8225 4.50724 33.4441 4.99403 33.1818 5.62963C32.9246 6.26524 32.7959 7.032 32.7959 7.92991C32.7959 8.83792 32.9195 9.61477 33.1667 10.2605C33.4139 10.9062 33.7821 11.4005 34.2714 11.7435C34.7608 12.0866 35.3686 12.2581 36.095 12.2581C36.7357 12.2581 37.2679 12.1648 37.6916 11.9781C38.1204 11.7915 38.4407 11.5266 38.6526 11.1836C38.8644 10.8406 38.9704 10.437 38.9704 9.97293L39.6968 10.0486H36.1555V7.05218H43.0261V9.20112C43.0261 10.6136 42.726 11.8217 42.1257 12.8256C41.5304 13.8244 40.7082 14.5911 39.6589 15.1259C38.6147 15.6555 37.4167 15.9204 36.0647 15.9204C34.5565 15.9204 33.2323 15.6 32.0922 14.9594C30.9522 14.3187 30.0618 13.4057 29.4212 12.2202C28.7856 11.0348 28.4678 9.62486 28.4678 7.99045C28.4678 6.70915 28.662 5.57414 29.0504 4.58543C29.4439 3.59671 29.9887 2.76185 30.6848 2.08085C31.381 1.3948 32.1855 0.877739 33.0986 0.529669C34.0116 0.176556 34.9903 0 36.0345 0C36.9526 0 37.8051 0.131157 38.592 0.39347C39.384 0.650737 40.0827 1.01898 40.688 1.49821C41.2984 1.97239 41.7902 2.53485 42.1635 3.18559C42.5368 3.83632 42.7638 4.55012 42.8445 5.32697H38.592Z" fill="#FD9B2B"/>
        <path d="M26.5817 7.96018C26.5817 9.68539 26.2462 11.1407 25.5753 12.3262C24.9044 13.5066 23.9989 14.402 22.8589 15.0124C21.7188 15.6177 20.4476 15.9204 19.0452 15.9204C17.6328 15.9204 16.3565 15.6152 15.2165 15.0048C14.0815 14.3894 13.1785 13.4914 12.5076 12.311C11.8417 11.1256 11.5088 9.6753 11.5088 7.96018C11.5088 6.23497 11.8417 4.78216 12.5076 3.60175C13.1785 2.4163 14.0815 1.52091 15.2165 0.915572C16.3565 0.305191 17.6328 0 19.0452 0C20.4476 0 21.7188 0.305191 22.8589 0.915572C23.9989 1.52091 24.9044 2.4163 25.5753 3.60175C26.2462 4.78216 26.5817 6.23497 26.5817 7.96018ZM22.2535 7.96018C22.2535 7.032 22.1299 6.2501 21.8828 5.6145C21.6406 4.97385 21.2799 4.48958 20.8007 4.16169C20.3265 3.82876 19.7414 3.66229 19.0452 3.66229C18.3491 3.66229 17.7614 3.82876 17.2822 4.16169C16.808 4.48958 16.4473 4.97385 16.2002 5.6145C15.958 6.2501 15.8369 7.032 15.8369 7.96018C15.8369 8.88836 15.958 9.67278 16.2002 10.3134C16.4473 10.949 16.808 11.4333 17.2822 11.7662C17.7614 12.0941 18.3491 12.2581 19.0452 12.2581C19.7414 12.2581 20.3265 12.0941 20.8007 11.7662C21.2799 11.4333 21.6406 10.949 21.8828 10.3134C22.1299 9.67278 22.2535 8.88836 22.2535 7.96018Z" fill="#FD9B2B"/>
        <path d="M0 15.7083V0.21167H4.20709V12.3184H10.4723V15.7083H0Z" fill="#FD9B2B"/>
      </svg>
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
