"use client";
//Set error to client side
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error;
  reset: () => void; //set the reload function
}) {
  return (
    <div className="flex h-screen flex-col items-center justify-center space-y-4">
      <h2 className="text-2xl font-bold text-red-600">Something went wrong!</h2>
      <p className="text-gray-600">{error.message}</p>
      <button
        onClick={() => reset()} //only reload when user click
        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
      >
        Try again!
      </button>
    </div>
  );
}
