library ieee;
use ieee.std_logic_1164.all;
use ieee.numeric_std.all;

entity MF_display_test is
    port (
        FPGA_CLK1_50 : in std_logic;
        KEY : in std_logic_vector(1 downto 0);
        ARDUINO_IO : inout std_logic_vector(15 downto 0)
    );
end MF_display_test;

architecture structural of MF_display_test is
    signal clk_4Hz : std_logic;
    signal count : unsigned(13 downto 0);
begin
    U0 : entity work.Freq_divider generic map (DIV => 12500000)
        port map (FPGA_CLK1_50, KEY(0), clk_4Hz);

    process(clk_4Hz, KEY(0))
    begin
        if KEY(0) = '0' then
            count <= (others => '0');
        elsif rising_edge(clk_4Hz) then
            if count = 9999 then count <= (others => '0');
            else count <= count + 1;
            end if;
        end if;
    end process;

    U1 : entity work.MF_display
        port map (clk => FPGA_CLK1_50, reset => KEY(0),
                  value => std_logic_vector(count),
                  DS => ARDUINO_IO(8), SHCP => ARDUINO_IO(7), STCP => ARDUINO_IO(4));

    ARDUINO_IO(15 downto 9) <= (others => 'Z');
    ARDUINO_IO(6 downto 5) <= (others => 'Z');
    ARDUINO_IO(3 downto 0) <= (others => 'Z');
end structural;
