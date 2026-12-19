# Horloge principale : 50 MHz.
create_clock -name FPGA_CLK1_50 -period 20.000 [get_ports {FPGA_CLK1_50}]
derive_clock_uncertainty
# Contrainte de base seulement : horloge derivee lente et interfaces
# externes non entierement contraintes dans cette version.
