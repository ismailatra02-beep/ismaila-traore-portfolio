library ieee;
use ieee.std_logic_1164.all;

entity MF_display is
    port (
        clk, reset : in std_logic;
        value : in std_logic_vector(13 downto 0);
        DS, SHCP, STCP : out std_logic
    );
end MF_display;

architecture structural of MF_display is
    signal bcd, frame : std_logic_vector(15 downto 0);
    signal digit : std_logic_vector(1 downto 0);
begin
    U1 : entity work.BCD_conv port map (value, bcd);
    U2 : entity work.Frame_builder port map (bcd, digit, frame);
    U3 : entity work.HC595_driver port map (clk, reset, frame, digit, DS, SHCP, STCP);
end structural;
