library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity Ripple_Adder_tb is
    generic (NB : positive := 4);
end Ripple_Adder_tb;

architecture sim of Ripple_Adder_tb is
    signal a, b, s : std_logic_vector(NB-1 downto 0);
    signal ci, co : std_logic;
begin
    UUT : entity work.Ripple_Adder
        generic map (N => NB)
        port map (i1 => a, i2 => b, i3 => ci, s => s, c => co);

    stimulus : process
        procedure check(av, bv : natural; cin : std_logic) is
            variable expected : unsigned(NB downto 0);
        begin
            a <= std_logic_vector(to_unsigned(av, NB));
            b <= std_logic_vector(to_unsigned(bv, NB));
            ci <= cin;
            expected := to_unsigned(av, NB+1) + to_unsigned(bv, NB+1);
            if cin = '1' then expected := expected + 1; end if;
            wait for 10 ns;
            assert unsigned(co & s) = expected
                report "Erreur de somme ou de retenue" severity failure;
        end procedure;
    begin
        assert NB >= 4 and NB <= 16 severity failure;
        if NB = 4 then
            check(1, 2, '0');
            check(1, 2, '1');
            check(13, 6, '0');
            check(13, 15, '1');
        else
            check(2**NB-1, 1, '0');
            check(1, 2, '1');
            check(13, 6, '0');
            check(2**NB-1, 2**NB-1, '1');
        end if;
        report "Vecteurs Ripple_Adder conformes" severity note;
        wait;
    end process;
end sim;
