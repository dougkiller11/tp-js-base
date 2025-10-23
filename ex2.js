function testScope() {
  if (true) {
    var a = "var visible partout";
    let b = "let visible ici seulement";
  }

  console.log(a); //  fonctionne
  console.log(b); //  erreur
}
testScope();
//L’erreur se produit car la variable b, déclarée avec let,
//  est limitée à son bloc if et n’est donc pas accessible à l’extérieur,
//  contrairement à var qui est visible dans toute la fonction.