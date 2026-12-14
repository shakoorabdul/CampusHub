import "../styles/globals.css";
import Layout from "../components/Layout";
import { NotificationProvider } from "../components/NotificationContext";

export default function App({ Component, pageProps }) {
  return (
    <NotificationProvider>
      <Layout>
        <Component {...pageProps} />
      </Layout>
    </NotificationProvider>
  );
}