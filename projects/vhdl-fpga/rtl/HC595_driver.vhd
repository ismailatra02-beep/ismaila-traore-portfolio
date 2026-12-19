library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity HC595_driver is
    port (
        clk, reset : in std_logic;
        frame : in std_logic_vector(15 downto 0);
        digit : out std_logic_vector(1 downto 0);
        DS, SHCP, STCP : out std_logic
    );
end HC595_driver;

architecture behavior of HC595_driver is
    signal count : unsigned(17 downto 0);
    signal position : unsigned(15 downto 0);
begin
    process(clk, reset)
    begin
        if reset = '0' then
            count <= (others => '0');
        elsif rising_edge(clk) then
            count <= count + 1;
        end if;
    end process;

    position <= count(15 downto 0);
    digit <= std_logic_vector(count(17 downto 16));
    DS <= frame(15-to_integer(count(8 downto 5))) when position < 512 else '0';
    SHCP <= count(4) when position < 512 and reset = '1' else '0';
    STCP <= '1' when position >= 520 and position <= 535 and reset = '1' else '0';
end behavior;
