library ieee;
use ieee.std_logic_1164.all;

-- Diagnostic temporaire : chaque interrupteur pilote directement
-- la LED verte portant le meme indice.
-- Ne pas utiliser cette entite comme resultat final du TP.
entity DE0_IO_debug is
    port (
        SW   : in  std_logic_vector(9 downto 0);
        LEDG : out std_logic_vector(9 downto 0)
    );
end DE0_IO_debug;

architecture test of DE0_IO_debug is
begin
    LEDG <= SW;
end test;
