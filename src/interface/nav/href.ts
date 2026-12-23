/** Href de cada tela do Playground — hash da URL, o que dá link direto pra cada
    componente sem biblioteca de rotas (SideNav só navega por href). */
export function hrefForStory(id: string) {
  return `#/${encodeURIComponent(id)}`;
}
