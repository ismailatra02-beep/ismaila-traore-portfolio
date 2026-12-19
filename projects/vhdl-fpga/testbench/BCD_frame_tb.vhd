library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity BCD_frame_tb is
end BCD_frame_tb;

architecture sim of BCD_frame_tb is
    signal bin : std_logic_vector(13 downto 0);
    signal bcd, frame : std_logic_vector(15 downto 0);
    signal digit : std_logic_vector(1 downto 0) := "00";
begin
    U1 : entity work.BCD_conv port map (bin, bcd);
    U2 : entity work.Frame_builder port map (bcd, digit, frame);
    process
        procedure check(value : natural; expected : std_logic_vector(15 downto 0)) is
        begin
            bin <= std_logic_vector(to_unsigned(value, bin'length));
            wait for 10 ns;
            assert bcd = expected severity failure;
        end procedure;
    begin
        check(0, x"0000");
        check(237, x"0237");
        check(9999, x"9999");
        check(2026, x"2026");
        assert frame = x"A401" severity failure;
        digit <= "01"; wait for 10 ns; assert frame = x"C002" severity failure;
        digit <= "10"; wait for 10 ns; assert frame = x"A404" severity failure;
        digit <= "11"; wait for 10 ns; assert frame = x"8208" severity failure;
        report "Conversion BCD et trames conformes" severity note;
        wait;
    end process;
end sim;
