# Conception de systèmes numériques sur FPGA

[![Tests VHDL](https://github.com/ismailatra02-beep/ismaila-traore-portfolio/actions/workflows/vhdl-tests.yml/badge.svg)](https://github.com/ismailatra02-beep/ismaila-traore-portfolio/actions/workflows/vhdl-tests.yml)

Projet pédagogique de BUT2 GEII, parcours Électronique et Systèmes Embarqués, IUT d'Évry-Val-d'Essonne — Ismaila TRAORE, novembre–décembre 2026.

[Présentation du projet et résultats expérimentaux sur le portfolio](https://ismaila-traore.vercel.app/#projet-vhdl-ripple-adder)

## Objectif

Concevoir, simuler et intégrer des circuits numériques sur FPGA : des additionneurs élémentaires à une chaîne d'affichage décimal sur un shield multifonction. Le projet utilise Quartus II 13.1, ModelSim et TimeQuest.

| Plateforme | FPGA | Horloge |
| --- | --- | --- |
| Terasic DE0 | Cyclone III EP3C16F484C6 | 50 MHz |
| Terasic DE10-Nano | Cyclone V 5CSEBA6U23I7 | 50 MHz |

## Organisation du code

- `rtl/` : fonctions VHDL réutilisables.
  - Combinatoire : demi-additionneur HA, additionneur complet FA, Ripple_Adder générique, SSD.
  - Séquentiel : bascule D, registre parallèle, registre à décalage, compteur modulo M et diviseur.
  - Shield : conversion binaire–BCD (Double Dabble), construction de trames, transmission 74HC595 et pilote d'affichage multiplexé.
- `testbench/` : bancs de test consacrés aux additionneurs, au diviseur, aux trames BCD et à la transmission série.
- `boards/` : entités de démonstration et affectations de broches pour les deux cartes.
- `simulate.do` : script ModelSim de compilation et de lancement du premier banc de test.
- `run_tests.sh` : compilation complète et exécution automatique des bancs de test avec GHDL.

## Provenance et état de validation

Les fichiers `rtl/pack.vhd`, `rtl/SSD.vhd`, `rtl/Freq_divider.vhd`, `testbench/Freq_divider_tb.vhd`, `boards/de0/DE0_IO_debug.vhd` et `boards/de10-nano/DE10_Nano_Shield_Pins.qsf` ont été récupérés des fichiers conservés lors du TP. L'extrait de brochage DE0 est adapté du fichier QSF utilisé pendant les travaux.

Les autres descriptions et les nouveaux bancs de test sont **des reconstitutions documentées à partir des interfaces, architectures et vecteurs d'essai du compte rendu**, et non des copies exactes des sources historiques du projet Quartus. Ils n'ont pas fait l'objet d'une nouvelle compilation ModelSim/Quartus ni d'un nouvel essai physique lors de la préparation de ce dépôt. En revanche, l'ensemble du code est compilé et simulé automatiquement avec GHDL (voir « Tests automatiques »). Les résultats expérimentaux visibles sur le portfolio concernent exclusivement les manipulations effectuées pendant le TP.

Le contrôleur ADC fourni dans le cadre du TP et les comptes rendus complets ne sont pas redistribués ici. L'extension ADC/boutons n'est donc pas incluse. La commande des LED à partir des boutons n'a pas été validée sur la carte.

## Simulation

Dans ModelSim, ouvrir le dossier contenant ce README et saisir :

```tcl
do simulate.do
```

Le script compile les unités dans l'ordre requis et affiche le chronogramme de l'additionneur quatre bits. Pour changer de banc de test :

```tcl
quit -sim
vsim -gNB=8 work.Ripple_Adder_tb
add wave -r *
run 50 ns

quit -sim
vsim work.Freq_divider_tb
add wave -r *
run 400 ns

quit -sim
vsim work.BCD_frame_tb
add wave -r *
run 100 ns

quit -sim
vsim work.HC595_Transmitter_tb
add wave -r *
run 6 us
```

### Résultats attendus

| Banc de test | Vérification |
| --- | --- |
| Ripple_Adder (N = 4) | 1 + 2 = 3 ; 13 + 6 = 19 (avec retenue) |
| Ripple_Adder (N = 8) | 255 + 1 = 256 (somme = 0, retenue = 1) |
| Diviseur (DIV = 6) | période de sortie : 120 ns pour une horloge d'entrée à 20 ns |
| BCD et trames | 2026 → A401, C002, A404, 8208 |
| 74HC595 | 16 fronts de décalage et une validation pour A404 |

## Tests automatiques

Le script `run_tests.sh` compile les 23 fichiers avec GHDL, élabore les quatre entités de démonstration et exécute les bancs de test. Chaque banc vérifie ses résultats par des assertions : une valeur incorrecte arrête le test en erreur.

```bash
cd projects/vhdl-fpga
./run_tests.sh              # VHDL-93
GHDL_STD=08 ./run_tests.sh  # VHDL-2008
```

Le même script est exécuté par GitHub Actions à chaque modification du dossier, en VHDL-93 et VHDL-2008 (badge en haut de cette page). Le banc `Freq_divider_tb` d'origine a été complété par une vérification automatique de la période de sortie (120 ns).

Les composants sont instanciés directement par leur entité (`entity work.FA`, `entity work.HA`), ce qui garantit la même liaison sous ModelSim, Quartus et GHDL.

Cette simulation valide le comportement logique décrit dans les bancs de test. Elle ne remplace ni la compilation Quartus, ni l'analyse temporelle, ni les essais sur carte.

## Intégration matérielle

Dans Quartus, définir le FPGA cible, ajouter les fichiers RTL nécessaires puis choisir l'entité de niveau supérieur correspondant à l'essai : `Ripple_Adder_test` ou `Seq_test` sur DE0 ; `MF_display_test` sur DE10-Nano. Adapter les affectations QSF aux ports réellement utilisés. Le shield est piloté par DS = Arduino D8, SHCP = D7 et STCP = D4. Vérifier la révision de carte, le brochage et les niveaux logiques avant toute programmation.

Le fichier SDC fourni définit uniquement l'horloge principale de 50 MHz. Les interfaces externes et l'horloge dérivée lente ne sont pas intégralement contraintes dans cette version ; une analyse temporelle complète reste nécessaire pour un déploiement matériel robuste.

## Perspectives

- Recompiler les fichiers reconstitués sous Quartus et refaire les essais sur carte.
- Préférer une validation d'horloge (clock enable) à une horloge très lente générée dans le FPGA pour une nouvelle version.
- Achever le diagnostic d'acquisition analogique et des boutons.
