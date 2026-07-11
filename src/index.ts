#!/usr/bin/env node

type Explanation = {
    does: string;
    risk: string;
    when: string;
    safer?: string;
  };
  
  const explanations: Record<string, Explanation> = {
    "git add": {
      does: "Ajoute des fichiers dans la zone de préparation avant un commit.",
      risk: "Faible risque. Cela ne modifie pas l'historique Git.",
      when: "Quand tu veux préparer des fichiers pour un commit.",
      safer: "Tu peux utiliser `git add .` pour tout ajouter ou `git add fichier.ts` pour cibler un fichier."
    },
  
    "git commit": {
      does: "Crée un commit avec les fichiers préparés.",
      risk: "Faible risque si tu as bien vérifié les fichiers ajoutés.",
      when: "Quand tu veux sauvegarder une étape claire de ton travail.",
      safer: "Avant de commit, utilise `git status` pour vérifier ce qui sera inclus."
    },
  
    "git push": {
      does: "Envoie tes commits locaux vers le dépôt distant.",
      risk: "Moyen. Une fois envoyé, ton travail est partagé avec les autres.",
      when: "Quand tu veux publier ton travail sur GitHub/GitLab.",
      safer: "Vérifie ta branche avec `git branch` avant de push."
    },
  
    "git pull": {
      does: "Récupère les changements distants et les fusionne dans ta branche locale.",
      risk: "Moyen. Peut créer des conflits.",
      when: "Quand tu veux mettre ta branche à jour.",
      safer: "Tu peux faire `git fetch` avant pour voir les changements sans les appliquer."
    },
  
    "git rebase": {
      does: "Rejoue tes commits au-dessus d'une autre branche.",
      risk: "Élevé. Peut réécrire l'historique local.",
      when: "Quand tu veux garder un historique propre avant de merger.",
      safer: "Évite de rebase une branche déjà partagée avec d'autres."
    },
  
    "git reset --hard": {
      does: "Annule les changements locaux et remet les fichiers à l'état du commit ciblé.",
      risk: "Très élevé. Les changements non sauvegardés peuvent être perdus définitivement.",
      when: "Seulement si tu es sûr de vouloir supprimer tes changements.",
      safer: "Utilise d'abord `git stash` ou `git reset --soft` si tu veux garder tes modifications."
    },
  
    "git stash": {
      does: "Met tes changements de côté temporairement.",
      risk: "Faible. Mais tu peux oublier ce que tu as stash.",
      when: "Quand tu veux changer de branche sans perdre ton travail actuel.",
      safer: "Utilise `git stash list` pour voir tes stashs."
    },
  
    "git checkout": {
      does: "Change de branche ou restaure des fichiers.",
      risk: "Moyen. Peut écraser des modifications si mal utilisé.",
      when: "Quand tu veux changer de branche ou revenir à un ancien état.",
      safer: "Pour changer de branche, préfère `git switch`."
    },
  
    "git switch": {
      does: "Change de branche.",
      risk: "Faible.",
      when: "Quand tu veux passer d'une branche à une autre.",
      safer: "Utilise `git switch -c nouvelle-branche` pour créer une branche."
    },
  
    "git merge": {
      does: "Fusionne une branche dans ta branche actuelle.",
      risk: "Moyen. Peut créer des conflits.",
      when: "Quand tu veux intégrer le travail d'une autre branche.",
      safer: "Fais `git status` avant de merge."
    }
  };
  
  function normalizeCommand(input: string): string {
    const command = input.trim();
  
    if (command.startsWith("git reset --hard")) return "git reset --hard";
    if (command.startsWith("git add")) return "git add";
    if (command.startsWith("git commit")) return "git commit";
    if (command.startsWith("git push")) return "git push";
    if (command.startsWith("git pull")) return "git pull";
    if (command.startsWith("git rebase")) return "git rebase";
    if (command.startsWith("git stash")) return "git stash";
    if (command.startsWith("git checkout")) return "git checkout";
    if (command.startsWith("git switch")) return "git switch";
    if (command.startsWith("git merge")) return "git merge";
  
    return command;
  }
  
  function explain(command: string): void {
    const normalized = normalizeCommand(command);
    const explanation = explanations[normalized];
  
    if (!explanation) {
      console.log("❌ Commande non reconnue pour l'instant.");
      console.log("💡 Exemple : git-explain \"git rebase origin/main\"");
      return;
    }
  
    console.log(`\n🔍 Commande : ${command}\n`);
    console.log(`✅ Ce que ça fait :\n${explanation.does}\n`);
    console.log(`⚠️ Risque :\n${explanation.risk}\n`);
    console.log(`🧠 Quand l'utiliser :\n${explanation.when}\n`);
  
    if (explanation.safer) {
      console.log(`💡 Conseil :\n${explanation.safer}\n`);
    }
  }
  
  const command = process.argv.slice(2).join(" ");
  
  if (!command) {
    console.log("Usage :");
    console.log('  git-explain "git rebase origin/main"');
    process.exit(0);
  }
  
  explain(command);