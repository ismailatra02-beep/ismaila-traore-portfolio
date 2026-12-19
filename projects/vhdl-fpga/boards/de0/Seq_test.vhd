library ieee;
use ieee.std_logic_1164.all;

entity Seq_test is
    port (
        CLOCK_50 : in std_logic;
        BUTTON : in std_logic_vector(2 downto 0);
        SW : in std_logic_vector(9 downto 0);
        LEDG : out std_logic_vector(9 downto 0);
        HEX0_D : out std_logic_vector(6 downto 0)
    );
end Seq_test;

architecture structural of Seq_test is
    signal clk_manual, reset : std_logic;
    signal count : std_logic_vector(3 downto 0);
begin
    clk_manual <= not BUTTON(1);
    reset <= BUTTON(0);
    U0 : entity work.D_ff port map (clk_manual, reset, SW(9), LEDG(9));
    U1 : entity work.Reg_N generic map (N => 4)
        port map (clk_manual, reset, SW(3 downto 0), LEDG(3 downto 0));
    U2 : entity work.Shift_Reg generic map (N => 4)
        port map (clk_manual, reset, SW(8), LEDG(7 downto 4), open);
    U3 : entity work.Counter generic map (M => 10)
        port map (clk_manual, reset, count);
    U4 : entity work.SSD port map (count, HEX0_D);
    U5 : entity work.Freq_divider
        port map (CLOCK_50, reset, LEDG(8));
end structural;
