library ieee;
use ieee.std_logic_1164.all;

entity Freq_divider_tb is
end Freq_divider_tb;

architecture sim of Freq_divider_tb is

    signal clk     : std_logic := '0';
    signal reset   : std_logic := '0';
    signal clk_out : std_logic := '0';

begin

    -- Instance du diviseur de frequence
    uut : entity work.Freq_divider
        generic map (
            DIV => 6
        )
        port map (
            clk_in  => clk,
            reset   => reset,
            clk_out => clk_out
        );

    -- Horloge de 50 MHz : periode de 20 ns
    clk <= not clk after 10 ns;

    -- Reset actif au demarrage, relache a 15 ns
    reset <= '1' after 15 ns;

end sim;
