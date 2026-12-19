library ieee;
use ieee.std_logic_1164.all;

entity Reg_N is
    generic (N : integer := 8);
    port (
        clk, reset : in std_logic;
        d : in std_logic_vector(N-1 downto 0);
        q : out std_logic_vector(N-1 downto 0)
    );
end Reg_N;

architecture behavior of Reg_N is
begin
    process(clk, reset)
    begin
        if reset = '0' then
            q <= (others => '0');
        elsif rising_edge(clk) then
            q <= d;
        end if;
    end process;
end behavior;
