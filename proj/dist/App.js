"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const jsx_runtime_1 = require("react/jsx-runtime");
const App = (props) => {
    const unusedVar = 10;
    const handleClick = (value) => {
        console.log(value.toUpperCase());
    };
    return ((0, jsx_runtime_1.jsxs)("div", { children: [(0, jsx_runtime_1.jsx)("h1", { children: props.title.toUpperCase() }), (0, jsx_runtime_1.jsx)("p", { children: props.count.toFixed(2) }), (0, jsx_runtime_1.jsx)("button", { onClick: () => handleClick(123), children: "Click" })] }));
};
exports.default = App;
//# sourceMappingURL=App.js.map