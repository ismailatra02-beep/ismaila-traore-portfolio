library ieee;
use ieee.std_logic_1164.all;

entity HA is
    port (i1, i2 : in std_logic; s, c : out std_logic);
end HA;

architecture dataflow of HA is
begin
    s <= i1 xor i2;
    c <= i1 and i2;
end dataflow;
