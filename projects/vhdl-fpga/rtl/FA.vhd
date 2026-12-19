library ieee;
use ieee.std_logic_1164.all;
use work.pack.all;

entity FA is
    port (i1, i2, i3 : in std_logic; s, c : out std_logic);
end FA;

architecture structural of FA is
    signal sum1, carry1, carry2 : std_logic;
begin
    HA1 : entity work.HA port map (i1 => i1, i2 => i2, s => sum1, c => carry1);
    HA2 : entity work.HA port map (i1 => sum1, i2 => i3, s => s, c => carry2);
    c <= carry1 or carry2;
end structural;
