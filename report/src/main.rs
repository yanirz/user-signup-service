use smallvec::SmallVec;

fn main() {
    let mut rows: SmallVec<[u32; 4]> = SmallVec::new();
    for argument in std::env::args().skip(1) {
        rows.push(argument.parse().unwrap_or(0));
    }
    rows.grow(rows.len());
    println!("{:?}", rows);
}
