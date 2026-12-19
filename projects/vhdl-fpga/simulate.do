# A exécuter dans ModelSim depuis la racine du dossier vhdl-fpga.
if {![file isdirectory work]} {vlib work}
vmap work work
vcom -93 rtl/pack.vhd
foreach unit {HA FA Ripple_Adder SSD D_ff Reg_N Shift_Reg Counter Freq_divider BCD_conv Frame_builder HC595_driver MF_display HC595_Transmitter} {
    vcom -93 rtl/${unit}.vhd
}
foreach unit {Freq_divider_tb Ripple_Adder_tb BCD_frame_tb HC595_Transmitter_tb} {
    vcom -93 testbench/${unit}.vhd
}
vcom -93 boards/de0/DE0_IO_debug.vhd boards/de0/Ripple_Adder_test.vhd boards/de0/Seq_test.vhd
vcom -93 boards/de10-nano/MF_display_test.vhd
# Simulation interactive de l'additionneur ; autres tests dans README.
vsim -gNB=4 work.Ripple_Adder_tb
add wave -r sim:/Ripple_Adder_tb/*
run 50 ns
