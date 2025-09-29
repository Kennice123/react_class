
 /* var → function-scoped, can be redeclared.
 let → block-scoped, can be reassigned but not redeclared.
 const → block-scoped, cannot be reassigned or redeclared.
*/

var course = "MTH 201"; // can be redeclared
let lecturer = "Dr. Smith"; // block-scoped
const year = 2025; // fixed value
console.log(`${course} taught by ${lecturer} in ${year}`);


