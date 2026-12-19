library ieee;
use ieee.std_logic_1164.all;

entity Ripple_Adder_test is
    port (SW : in std_logic_vector(9 downto 0);
          LEDG : out std_logic_vector(9 downto 0));
end Ripple_Adder_test;

architecture structural of Ripple_Adder_test is
begin
    U0 : entity work.Ripple_Adder generic map (N => 4)
        port map (i1 => SW(3 downto 0), i2 => SW(7 downto 4),
                  i3 => SW(9), s => LEDG(3 downto 0), c => LEDG(9));
    LEDG(8 downto 4) <= (others => '0');
end structural;
