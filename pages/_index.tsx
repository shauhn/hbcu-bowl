import { useEffect } from "react";
import { hbcuGame } from "../helpers/hbcuGame";
import { hbcuMarkup } from "../helpers/hbcuMarkup";

// The game owns its screen. Its markup lives in a container outside React's tree, so a React
// re-render or remount (dev reloads, strict mode) never swaps the elements the game is drawing on.
function mountGame() {
  if (!document.getElementById("hbcu-root")) {
    const root = document.createElement("div");
    root.id = "hbcu-root";
    root.style.display = "contents";
    root.innerHTML = hbcuMarkup;
    document.body.appendChild(root);
  }
  hbcuGame();
}

export default function IndexPage() {
  useEffect(() => {
    mountGame();
  }, []);

  return (
    <>
      <title>HBCU Bowl</title>
      <meta name="description" content="Retro HBCU football: call plays, march the band, win the Classic." />
      <meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover" />
      <meta name="apple-mobile-web-app-capable" content="yes" />
      <meta name="mobile-web-app-capable" content="yes" />
      <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      <meta name="apple-mobile-web-app-title" content="HBCU Bowl" />
      <meta name="theme-color" content="#1f3a1c" />
    </>
  );
}
