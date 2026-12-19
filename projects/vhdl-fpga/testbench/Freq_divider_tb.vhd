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

    -- Verification automatique (ajoutee pour les tests) :
    -- avec DIV = 6 et une horloge de 20 ns, la sortie doit avoir une periode de 120 ns.
    check : process
        variable t_prev : time;
    begin
        wait until rising_edge(clk_out);
        t_prev := now;
        for k in 1 to 3 loop
            wait until rising_edge(clk_out);
            assert now - t_prev = 120 ns
                report "Periode de clk_out incorrecte : " & time'image(now - t_prev)
                severity failure;
            t_prev := now;
        end loop;
        report "Diviseur DIV = 6 conforme : periode de 120 ns" severity note;
        wait;
    end process check;

end sim;
