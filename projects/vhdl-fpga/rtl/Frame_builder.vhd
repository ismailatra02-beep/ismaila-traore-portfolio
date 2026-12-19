library ieee;
use ieee.std_logic_1164.all;

entity Frame_builder is
    port (
        bcd : in std_logic_vector(15 downto 0);
        digit : in std_logic_vector(1 downto 0);
        frame : out std_logic_vector(15 downto 0)
    );
end Frame_builder;

architecture structural of Frame_builder is
    signal selected_digit, digit_mask : std_logic_vector(3 downto 0);
    signal segments : std_logic_vector(6 downto 0);
begin
    with digit select selected_digit <=
        bcd(15 downto 12) when "00",
        bcd(11 downto 8) when "01",
        bcd(7 downto 4) when "10",
        bcd(3 downto 0) when others;
    with digit select digit_mask <=
        "0001" when "00",
        "0010" when "01",
        "0100" when "10",
        "1000" when others;
    U0 : entity work.SSD port map (selected_digit, segments);
    frame <= '1' & segments & "0000" & digit_mask;
end structural;
