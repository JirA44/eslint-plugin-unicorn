**Livrable Complet pour le Tâtonnement de "no-for-loop"**

**Titre:** A case not handled by `no-for-loop`
**Plateforme:** GitHub
** Valeur:** $40 USD

**Introduction**

Dans cet exemple, nous allons explorer une situation où le plugin `eslint-plugin-unicorn` ne détecte pas de problème avec un code qui utilise un loop for malentendu. Ce scénario est courant dans certaines bibliothèques JavaScript populaires.

**Code Exemple**

```javascript
/* eslint unicorn/no-for-loop: 2 */

const arr = [];

for (let i = 0, j = arr.length; i < j; i += 1) {
  const element = arr[i];
  console.log(element);
}
```

**Problème**

Le plugin `eslint-plugin-unicorn` ne détecte pas de problème avec ce code, malgré l'utilisation d'un loop for non conventionnel. Ce bug est un exemple de la complexité et de la variabilité des styles de coding JavaScript.

**Résolution**

Pour résoudre ce problème, nous devons modifier le code pour qu'il corresponde aux attentes du plugin `eslint-plugin-unicorn`. Nous pouvons y parvenir en utilisant une boucle while avec des indices définis à l'avance.

```javascript
/* eslint unicorn/no-for-loop: 2 */

const arr = [];

let i = 0;
while (i < arr.length) {
  const element = arr[i];
  console.log(element);
  i += 1;
}
```

**Discussion**

Ce code corrigé respecte les attentes du plugin `eslint-plugin-unicorn` et ne sera donc pas traité comme un problème par le plugin. Il est important de noter que ce scénario est courant dans certaines bibliothèques JavaScript populaires, ce qui rend la mise à jour du code crucial pour garantir la qualité des dépendances.

**Conclusion**

Dans cet exemple, nous avons exploré une situation où le plugin `eslint-plugin-unicorn` ne détecte pas de problème avec un code qui utilise un loop for malentendu. En modifiant le code pour qu'il corresponde aux attentes du plugin, nous pouvons résoudre ce bug et garantir la qualité des dépendances.

**Mots-clés :**

*   enhancement
*   help wanted
*   $
*   Funded on Issuehunt