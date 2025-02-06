import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/tanstack-table/")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <div>
      <p>
        TanStack Table is a Headless UI library for building powerful tables &
        datagrids for TS/JS, React, Vue, Solid, Qwik, and Svelte.
      </p>
      <h1 className="text-lg font-medium">What is "headless" UI?</h1>
      <p>
        Headless UI is a term for libraries and utilities that provide the
        logic, state, processing and API for UI elements and interactions, but
        do not provide markup, styles, or pre-built implementations. Scratching
        your head yet? 😉 Headless UI has a few main goals:
      </p>
      <p>
        The hardest parts of building complex UIs usually revolve around state,
        events, side-effects, data computation/management. By removing these
        concerns from the markup, styles and implementation details, our logic
        and components can be more modular and reusable.
      </p>
      <p>
        Building UI is a very branded and custom experience, even if that means
        choosing a design system or adhering to a design spec. To support this
        custom experience, component-based UI libraries need to support a
        massive (and seemingly endless) API surface around markup and style
        customization. Headless UI libraries decouple your logic from your UI
      </p>
      <p>
        When you use a headless UI library, the complex task of data-processing,
        state-management, and business logic are handled for you, leaving you to
        worry about higher-cardinality decisions that differ across
        implementations and use cases.
      </p>{" "}
      <p>Want to dive deeper? Read more about Headless UI. </p>
      <h1 className="text-lg font-medium">
        Component-based libraries vs Headless libraries
      </h1>{" "}
      In the ecosystem of table/datagrid libraries, there are two main
      categories:{" "}
      <ul className="list-disc list-inside">
        <li>Component-based table libraries</li>
        <li>Headless table libraries </li>
      </ul>{" "}
      <h1 className="text-lg font-medium">
        Which kind of table library should I use?
      </h1>{" "}
      <p>
        Each approach has subtle tradeoffs. Understanding these subtleties will
        help you make the right decision for your application and team.
      </p>
      <h1 className="text-lg font-medium">Component-based Table Libraries</h1>{" "}
      <p>
        Component-based table libraries will typically supply you with a
        feature-rich drop-in solution and ready-to-use components/markup
        complete with styles/theming. AG Grid is a great example of this type of
        table library.
      </p>
      <h2 className="font-medium ">Pros:</h2>{" "}
      <ul className="list-disc list-inside">
        <li>Ship with ready-to-use markup/styles</li>
        <li>Little setup required </li>
        <li>Turn-key experience</li>
      </ul>{" "}
      <h2 className="font-medium">Cons:</h2>{" "}
      <ul className="list-disc list-inside">
        <li>Less control over markup</li>{" "}
        <li>Custom styles are typically theme-based</li>
        <li> Larger bundle-sizes</li>
        <li>Highly coupled to framework adapters and platforms</li>
      </ul>{" "}
      <p>
        <span className="font-bold">
          If you want a ready-to-use table and design/bundle-size are not hard
          requirements,
        </span>{" "}
        then you should consider using a component-based table library.
      </p>{" "}
      <p>
        There are a lot of component-based table libraries out there, but we
        believe AG Grid is the gold standard and is by far our favorite
        grid-sibling (don't tell the others 🤫).
      </p>{" "}
      <h1 className="text-lg font-medium">Headless Table Libraries </h1>Headless
      table libraries will typically supply you with functions, state, utilities
      and event listeners to build your own table markup or attach to existing
      table markups. <h2 className="font-medium">Pros:</h2>{" "}
      <ul className="list-disc list-inside">
        <li>Full control over markup and styles </li>
        <li>
          Supports all styling patterns (CSS, CSS-in-JS, UI libraries, etc)
        </li>{" "}
        <li>Portable. Run anywhere JS runs!</li>
      </ul>
      <h2 className="font-medium">Cons:</h2>{" "}
      <ul className="list-disc list-inside">
        <li>More setup required</li>
        <li>No markup,styles or themes provided </li>
      </ul>
      <p className="font-medium">
        If you want a lighter-weight table or full control over the design, then
        you should consider using a headless table library.
      </p>{" "}
      There are very few headless table libraries out there and obviously,
      TanStack Table is our favorite!
    </div>
  );
}
