library ieee;
use ieee.std_logic_1164.all;
use work.pack.all;

entity Ripple_Adder is
    generic (N : integer := 4);
    port (
        i1, i2 : in std_logic_vector(N-1 downto 0);
        i3 : in std_logic;
        s : out std_logic_vector(N-1 downto 0);
        c : out std_logic
    );
end Ripple_Adder;

architecture structural of Ripple_Adder is
    signal carry : std_logic_vector(N downto 0);
begin
    assert N > 0 report "N doit etre strictement positif" severity failure;
    carry(0) <= i3;
    gen : for k in 0 to N-1 generate
        U : entity work.FA port map (
            i1 => i1(k), i2 => i2(k), i3 => carry(k),
            s => s(k), c => carry(k+1)
        );
    end generate gen;
    c <= carry(N);
end structural;
