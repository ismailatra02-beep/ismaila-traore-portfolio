library ieee;
use ieee.std_logic_1164.all;

entity D_ff is
    port (clk, reset, d : in std_logic; q : out std_logic);
end D_ff;

architecture behavior of D_ff is
begin
    process(clk, reset)
    begin
        if reset = '0' then
            q <= '0';
        elsif rising_edge(clk) then
            q <= d;
        end if;
    end process;
end behavior;
