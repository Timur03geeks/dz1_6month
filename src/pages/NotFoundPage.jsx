import { Button } from "antd";

const NotFoundPage = () => {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh]">
      <h1 className="text-6xl font-bold text-blue-600">404</h1>
      <p className="mt-4 text-xl p-2 font-size-16">Page not found</p>
      <Button type="primary" href="/">
        Home
      </Button>
    </div>
  );
}

export default NotFoundPage;