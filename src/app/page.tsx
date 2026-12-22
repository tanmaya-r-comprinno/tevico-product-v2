import WireframesLayout from "./wireframes/layout";
import WireframesIndex from "./wireframes/page";

export { metadata } from "./wireframes/page";

export default function Root() {
  return (
    <WireframesLayout>
      <WireframesIndex />
    </WireframesLayout>
  );
}
