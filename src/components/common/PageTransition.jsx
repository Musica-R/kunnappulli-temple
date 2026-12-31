// No fade between routes: starting a page at opacity 0 showed up as a flash.
export default function PageTransition({ children }) {
  return <div>{children}</div>;
}
