library ieee;
use ieee.std_logic_1164.all;

entity HC595_Transmitter_tb is
end HC595_Transmitter_tb;

architecture sim of HC595_Transmitter_tb is
    signal clk : std_logic := '0';
    signal reset, start : std_logic := '0';
    signal ds, shcp, stcp, busy, done : std_logic;
    signal received : std_logic_vector(15 downto 0) := (others => '0');
    signal bits_read, latches : natural := 0;
    constant frame : std_logic_vector(15 downto 0) := x"A404";
begin
    clk <= not clk after 10 ns;
    UUT : entity work.HC595_Transmitter generic map (TICKS_PER_PHASE => 2)
        port map (clk, reset, start, frame, ds, shcp, stcp, busy, done);

    process(shcp)
    begin
        if rising_edge(shcp) then
            received <= received(14 downto 0) & ds;
            bits_read <= bits_read + 1;
        end if;
    end process;

    process(stcp)
    begin
        if rising_edge(stcp) then
            assert bits_read = 16 severity failure;
            assert received = frame severity failure;
            latches <= latches + 1;
        end if;
    end process;

    process
    begin
        wait for 20 ns;
        reset <= '1';
        wait for 20 ns;
        start <= '1';
        wait for 20 ns;
        start <= '0';
        wait until done = '1' for 5 us;
        assert done = '1' and latches = 1 severity failure;
        report "Transmission A404 conforme" severity note;
        wait;
    end process;
end sim;
