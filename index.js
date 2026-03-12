/* ===================================
   PURE JAVASCRIPT ALGEBRA SOLVER
   No external libraries required
=================================== */

// expand brackets like 3(x+2)
function expand(expr){

return expr.replace(/(\d+)\(([^)]+)\)/g,function(_,a,b){

let parts=b.split(/(?=[+-])/)

let result=parts.map(p=>a+"*"+p).join("+")
return result

})

}

// convert equation to standard form ax²+bx+c=0
function parseEquation(eq){

eq=eq.replace(/\s+/g,'')

let sides=eq.split("=")

if(sides.length!==2) return null

let left=expand(sides[0])
let right=expand(sides[1])

let expr=left+"-("+right+")"

// convert ^ to **
expr=expr.replace(/\^/g,"**")

let a=0,b=0,c=0

// detect x²
let quad=expr.match(/([+-]?\d*)x\*\*2/)

if(quad){

a=quad[1]
if(a===""||a==="+") a=1
if(a==="-" ) a=-1
a=Number(a)

}

// detect x
let lin=expr.match(/([+-]?\d*)x(?!\*)/)

if(lin){

b=lin[1]
if(b===""||b==="+") b=1
if(b==="-" ) b=-1
b=Number(b)

}

// constant
let constMatch=expr.replace(/[+-]?\d*x\*\*2/g,'')
                   .replace(/[+-]?\d*x/g,'')
                   .match(/[+-]?\d+/)

if(constMatch) c=Number(constMatch[0])

return {a:a,b:b,c:c}

}

// solve equation
function solveAlgebra(eq){

let p=parseEquation(eq)

if(!p) return null

let a=p.a
let b=p.b
let c=p.c

// linear
if(a===0 && b!==0){

let x=-c/b
return "x = "+x

}

// quadratic
if(a!==0){

let d=b*b-4*a*c

if(d<0) return "No real solution"

let x1=(-b+Math.sqrt(d))/(2*a)
let x2=(-b-Math.sqrt(d))/(2*a)

return "x = "+x1+" or x = "+x2

}

return null

}



/* =====================================
   ADVANCED ALGEBRA ENGINE (PURE JS)
   Supports:
   - linear expressions (2x + 3x)
   - simultaneous equations
   - linear inequalities
===================================== */


/* -----------------------------
SIMPLIFY EXPRESSIONS
Example: 2x + 3x = 5x
----------------------------- */

function simplifyExpression(expr){

expr = expr.replace(/\s+/g,'')

let xTerms = expr.match(/[+-]?\d*x/g)
let constTerms = expr.replace(/[+-]?\d*x/g,'').match(/[+-]?\d+/g)

let xTotal = 0
let constTotal = 0

if(xTerms){
xTerms.forEach(t=>{
let v=t.replace('x','')
if(v===''||v==='+') v=1
if(v==='-') v=-1
xTotal += Number(v)
})
}

if(constTerms){
constTerms.forEach(n=>{
constTotal += Number(n)
})
}

return {x:xTotal,c:constTotal}

}


/* -----------------------------
SOLVE LINEAR EQUATION
Example: 2x+3x=10
----------------------------- */

function solveLinear(eq){

eq = eq.replace(/\s+/g,'')

let parts = eq.split("=")

if(parts.length!==2) return null

let left = simplifyExpression(parts[0])
let right = simplifyExpression(parts[1])

let a = left.x - right.x
let b = right.c - left.c

if(a===0) return null

let x = b/a

return "x = " + x

}


/* -----------------------------
SIMULTANEOUS EQUATIONS
Example:
2x + y = 5
x - y = 1
----------------------------- */

function solveSimultaneous(eq1,eq2){

eq1 = eq1.replace(/\s+/g,'')
eq2 = eq2.replace(/\s+/g,'')

function parse(eq){

let sides = eq.split("=")

let left = sides[0]

let ax = (left.match(/[+-]?\d*x/)||['0'])[0]
let by = (left.match(/[+-]?\d*y/)||['0'])[0]

let c = Number(sides[1])

ax=ax.replace('x','')
by=by.replace('y','')

if(ax===''||ax==='+') ax=1
if(ax==='-') ax=-1

if(by===''||by==='+') by=1
if(by==='-') by=-1

return {a:Number(ax),b:Number(by),c:c}

}

let e1=parse(eq1)
let e2=parse(eq2)

let D = e1.a*e2.b - e2.a*e1.b

if(D===0) return "No unique solution"

let x = (e1.c*e2.b - e2.c*e1.b)/D
let y = (e1.a*e2.c - e2.a*e1.c)/D

return "x = "+x+" , y = "+y

}


/* -----------------------------
LINEAR INEQUALITY
Example:
2x + 3 > 7
----------------------------- */

function solveInequality(eq){

eq = eq.replace(/\s+/g,'')

let symbol

if(symbol === "<") symbol = "<";
else if(symbol === ">") symbol = ">";
else if(symbol === ">=") symbol = ">=";
else if(symbol === "<=") symbol = "<=";

let parts = eq.split(symbol)

let left = simplifyExpression(parts[0])
let right = simplifyExpression(parts[1])

let a = left.x - right.x
let b = right.c - left.c

if(a===0) return null

let x = b/a

if(a<0){
if(symbol==="<") symbol=">"
else if(symbol===">") symbol="<"
}

return "x " + symbol + " " + x

}