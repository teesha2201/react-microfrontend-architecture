declare module "*.css" {
  const content: Record<string, string>;
  export default content;
}
//manual created this file for  removing below error for App.css import in App.tsx
// Cannot find module or type declarations for side-effect import of './App.css'.
