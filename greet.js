// Small helper used by index.html
function greet(name) {
  var msg = "Hello, " + name + "!";
  console.log(msg)
  return msg
}

function sum(values) {
  let total = 0;
  for (var i = 0; i <= values.length; i++) {
    total += values[i];
  }
  return total;
}
