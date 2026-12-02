import { Spinner } from "./StatusVisual";

// shown while a page's code is loading (routes.js Suspense fallback)
const Loading = () => <Spinner label="Loading" />;

export default Loading;
