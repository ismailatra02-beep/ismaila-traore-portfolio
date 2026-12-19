#!/usr/bin/env bash
# Compile toutes les unites VHDL puis lance les bancs de test avec GHDL.
# Usage : ./run_tests.sh   (depuis le dossier projects/vhdl-fpga)
set -euo pipefail
cd "$(dirname "$0")"

STD="${GHDL_STD:-93}"
WORK="$(mktemp -d)"
trap 'rm -rf "$WORK"' EXIT
G="ghdl"
OPTS=(--std="$STD" --workdir="$WORK")

echo "GHDL : $($G --version | head -n 1)"
echo "Norme VHDL : $STD"

SOURCES=(
  rtl/pack.vhd
  rtl/HA.vhd rtl/FA.vhd rtl/Ripple_Adder.vhd rtl/SSD.vhd
  rtl/D_ff.vhd rtl/Reg_N.vhd rtl/Shift_Reg.vhd rtl/Counter.vhd rtl/Freq_divider.vhd
  rtl/BCD_conv.vhd rtl/Frame_builder.vhd rtl/HC595_driver.vhd rtl/MF_display.vhd rtl/HC595_Transmitter.vhd
  testbench/Freq_divider_tb.vhd testbench/Ripple_Adder_tb.vhd testbench/BCD_frame_tb.vhd testbench/HC595_Transmitter_tb.vhd
  boards/de0/DE0_IO_debug.vhd boards/de0/Ripple_Adder_test.vhd boards/de0/Seq_test.vhd
  boards/de10-nano/MF_display_test.vhd
)

echo "== Compilation de ${#SOURCES[@]} fichiers"
for f in "${SOURCES[@]}"; do
  $G -a "${OPTS[@]}" "$f"
done

echo "== Elaboration des entites de demonstration"
for top in Ripple_Adder_test Seq_test MF_display_test DE0_IO_debug; do
  $G -e "${OPTS[@]}" "$top"
  echo "   $top : ok"
done

run() {  # run <banc> <duree> [generique]
  local tb="$1" stop="$2"; shift 2
  echo "== $tb $*"
  $G -r "${OPTS[@]}" "$tb" "$@" --stop-time="$stop" --assert-level=error \
     --ieee-asserts=disable-at-0
}

run Ripple_Adder_tb      50ns -gNB=4
run Ripple_Adder_tb      50ns -gNB=8
run Freq_divider_tb      400ns
run BCD_frame_tb         100ns
run HC595_Transmitter_tb 6us

echo "== Tous les bancs de test sont conformes"
