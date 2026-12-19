library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity Counter is
    generic (M : integer := 10);
    port (
        clk, reset : in std_logic;
        q : out std_logic_vector(3 downto 0)
    );
end Counter;

architecture behavior of Counter is
    signal cnt : unsigned(3 downto 0);
begin
    assert M >= 1 and M <= 16 report "M doit etre compris entre 1 et 16" severity failure;
    process(clk, reset)
    begin
        if reset = '0' then
            cnt <= (others => '0');
        elsif rising_edge(clk) then
            if cnt = to_unsigned(M-1, cnt'length) then
                cnt <= (others => '0');
            else
                cnt <= cnt + 1;
            end if;
        end if;
    end process;
    q <= std_logic_vector(cnt);
end behavior;
