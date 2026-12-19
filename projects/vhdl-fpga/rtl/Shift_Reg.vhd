library ieee;
use ieee.std_logic_1164.all;

entity Shift_Reg is
    generic (N : integer := 8);
    port (
        clk, reset, din : in std_logic;
        q : out std_logic_vector(N-1 downto 0);
        dout : out std_logic
    );
end Shift_Reg;

architecture behavior of Shift_Reg is
    signal r : std_logic_vector(N-1 downto 0);
begin
    process(clk, reset)
    begin
        if reset = '0' then
            r <= (others => '0');
        elsif rising_edge(clk) then
            r <= din & r(N-1 downto 1);
        end if;
    end process;
    q <= r;
    dout <= r(0);
end behavior;
