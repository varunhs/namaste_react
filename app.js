/**
 * Nested elements in React
 * <div id="parent">
 *  <div id="child">
 *      <h1 id="heading"></h1>
 *      <h2 id="heading2"></h2>
 *  </div>
 * </div>
 */

// Creating nested elements in react
const parent = React.createElement(
    "div",
    { id: "parent" },
    React.createElement(
        "div",
        { id: "child" },

        // For single child
        // React.createElement(
        //     "h1",
        //     {},
        //     "I am an h1 tag"
        // )

        /**
         * 
         * If we need to create a multiple childrens inside parent we need to pass childrens in an array like below 
         * 
         * */

        [
            React.createElement(
                "h1",
                {},
                "I am an h1 tag"
            ),
            React.createElement(
                "h2",
                {},
                "I am an h2 tag"
            )
        ]
    )
);

const heading = React.createElement(
    "h1",
    { id: "heading" }, // Props
    "Hello World from React!" // Children
);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
