function Message() {
  // Dynamic content inside JSX
  const name = "John";
  // Javascript as  XML (JSX)
  if (name) return <h1>Hello {name}</h1>;
  else return <h1>Hello world</h1>;
}
export default Message;
